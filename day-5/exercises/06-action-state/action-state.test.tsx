import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InviteButton } from './InviteButton';

/** Her çağrıda yeni bir bekleyen istek açan sahte sunucu. Hangi isteğin nasıl biteceğine test karar verir. */
function fakeServer() {
  const pending: { resolve: () => void; reject: (error: Error) => void }[] = [];
  const sendInvite = vi.fn(
    () =>
      new Promise<void>((resolve, reject) => {
        pending.push({ resolve, reject });
      }),
  );
  const answer = async (settle: () => void) => {
    await act(async () => settle());
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  };
  return {
    sendInvite,
    succeed: () => answer(() => pending.shift()?.resolve()),
    fail: () => answer(() => pending.shift()?.reject(new Error('500'))),
  };
}

const EMAIL = 'ayse.yilmaz@example.com';
const button = () => screen.getByRole('button');

describe('InviteButton', () => {
  it('daveti gönderir ve sonucu gösterir', async () => {
    const server = fakeServer();
    render(<InviteButton email={EMAIL} sendInvite={server.sendInvite} />);
    fireEvent.click(button());
    expect(server.sendInvite).toHaveBeenCalledWith(EMAIL);
    await server.succeed();
    expect(screen.getByRole('status')).toHaveTextContent('1 davet gönderildi');
  });

  it('beklerken düğme devre dışı kalır ve "Gönderiliyor…" yazar', async () => {
    const server = fakeServer();
    render(<InviteButton email={EMAIL} sendInvite={server.sendInvite} />);
    fireEvent.click(button());
    expect(button()).toBeDisabled();
    expect(button()).toHaveTextContent('Gönderiliyor…');
    await server.succeed();
    expect(button()).toBeEnabled();
    expect(button()).toHaveTextContent('Davet gönder');
  });

  it('iki kez basmak tek davet gönderir', async () => {
    const server = fakeServer();
    render(<InviteButton email={EMAIL} sendInvite={server.sendInvite} />);
    fireEvent.click(button());
    fireEvent.click(button());
    expect(server.sendInvite).toHaveBeenCalledTimes(1);
    await server.succeed();
  });

  it('hata mesajı, sonraki başarılı gönderimde kalkar', async () => {
    const server = fakeServer();
    render(<InviteButton email={EMAIL} sendInvite={server.sendInvite} />);
    fireEvent.click(button());
    await server.fail();
    expect(screen.getByRole('alert')).toHaveTextContent('Davet gönderilemedi.');

    fireEvent.click(button());
    await server.succeed();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('1 davet gönderildi');
  });

  it('her başarılı gönderim sayıyı bir önceki sonuçtan artırır', async () => {
    const server = fakeServer();
    render(<InviteButton email={EMAIL} sendInvite={server.sendInvite} />);
    fireEvent.click(button());
    await server.succeed();
    fireEvent.click(button());
    await server.succeed();
    expect(screen.getByRole('status')).toHaveTextContent('2 davet gönderildi');
  });
});

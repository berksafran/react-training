import { useRef } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { ProfileHead } from './ProfileHead';
import { ProfileTabs } from './ProfileTabs';
import { SearchField } from './SearchField';
import { WidthLabel } from './WidthLabel';

const [ayse, mehmet] = team;

describe('SearchField', () => {
  function Toolbar() {
    const ref = useRef<HTMLInputElement>(null);
    return (
      <>
        <SearchField label="Ara" ref={ref} />
        <button type="button" onClick={() => ref.current?.focus()}>
          Aramaya git
        </button>
      </>
    );
  }

  it('forwardRef sarmalayıcısı olmadan, düz bir fonksiyon bileşeni', () => {
    expect(typeof SearchField).toBe('function');
  });

  it('ref prop olarak verilince input’a ulaşır', () => {
    render(<Toolbar />);
    fireEvent.click(screen.getByRole('button', { name: 'Aramaya git' }));
    expect(screen.getByRole('searchbox', { name: 'Ara' })).toHaveFocus();
  });
});

describe('WidthLabel', () => {
  // jsdom'da ResizeObserver yok: açık gözlemcileri sayan bir taklit.
  const observers = new Set<FakeResizeObserver>();
  class FakeResizeObserver {
    constructor(private callback: ResizeObserverCallback) {}
    observe() {
      observers.add(this);
    }
    disconnect() {
      observers.delete(this);
    }
    unobserve() {}
    resize(width: number) {
      this.callback([{ contentRect: { width } } as ResizeObserverEntry], this as unknown as ResizeObserver);
    }
  }

  beforeEach(() => {
    observers.clear();
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('genişliği gösterir', () => {
    render(<WidthLabel>Kart</WidthLabel>);
    act(() => {
      for (const observer of observers) observer.resize(320);
    });
    expect(screen.getByText('320px')).toBeInTheDocument();
  });

  it('yeniden render’da gözlemci birikmez', () => {
    const { rerender } = render(<WidthLabel>Kart</WidthLabel>);
    rerender(<WidthLabel>Kart 2</WidthLabel>);
    rerender(<WidthLabel>Kart 3</WidthLabel>);
    expect(observers.size).toBe(1);
  });

  it('kaldırılınca gözlemciyi kapatır', () => {
    const { unmount } = render(<WidthLabel>Kart</WidthLabel>);
    unmount();
    expect(observers.size).toBe(0);
  });
});

describe('ProfileHead', () => {
  const description = () => document.head.querySelector('meta[name="description"]');

  it('sekme başlığını ve açıklamayı yazar', () => {
    render(<ProfileHead member={ayse!} />);
    expect(document.title).toBe(`${ayse!.name} · Ekip Dizini`);
    expect(description()).toHaveAttribute('content', ayse!.title);
  });

  it('üye değişince ikisini de günceller', () => {
    const { rerender } = render(<ProfileHead member={ayse!} />);
    rerender(<ProfileHead member={mehmet!} />);
    expect(document.title).toBe(`${mehmet!.name} · Ekip Dizini`);
    expect(description()).toHaveAttribute('content', mehmet!.title);
  });

  it('bileşen kalkınca açıklama da kalkar', () => {
    const { unmount } = render(<ProfileHead member={ayse!} />);
    unmount();
    expect(description()).not.toBeInTheDocument();
  });
});

describe('ProfileTabs', () => {
  const tab = (name: string) => screen.getByRole('tab', { name });
  const note = () => screen.getByLabelText('Not');

  it('sekmeler arasında gidip gelince yarım not korunur', () => {
    render(<ProfileTabs member={ayse!} />);
    fireEvent.click(tab('Notlar'));
    fireEvent.change(note(), { target: { value: 'Pazartesi 1:1' } });
    fireEvent.click(tab('Profil'));
    fireEvent.click(tab('Notlar'));
    expect(note()).toHaveValue('Pazartesi 1:1');
  });

  it('seçili olmayan panel ekranda görünmez', () => {
    render(<ProfileTabs member={ayse!} />);
    expect(screen.getByRole('heading', { name: ayse!.name })).toBeVisible();
    fireEvent.click(tab('Notlar'));
    expect(note()).toBeVisible();
    expect(screen.getByRole('heading', { name: ayse!.name, hidden: true })).not.toBeVisible();
  });
});

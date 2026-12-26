import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { click, controlServer, renderDirectory } from './test-utils';

vi.mock('./services');

const [ayse, mehmet] = team;
const panel = () => screen.getByRole('region', { name: 'Seçili üye' });
const select = (name: string) => click(screen.getByRole('button', { name }));

afterEach(() => vi.restoreAllMocks());

describe('Kontrol noktası 4: use() ve Suspense', () => {
  it('kimse seçili değilken yönlendirme yazar', async () => {
    await renderDirectory();
    expect(panel()).toHaveTextContent('Ayrıntılarını görmek için bir kişinin adına tıklayın.');
  });

  it('isme tıklayınca "Yükleniyor…", sonra ayrıntılar görünür', async () => {
    await renderDirectory();
    const server = controlServer();
    await select(ayse!.name);
    expect(panel()).toHaveTextContent('Yükleniyor…');
    await server.detailArrives(ayse!.id);
    expect(within(panel()).getByRole('heading', { name: ayse!.name })).toBeInTheDocument();
  });

  it('hızlı iki tıklamada son tıklanan kişi kalır', async () => {
    await renderDirectory();
    const server = controlServer();
    await select(ayse!.name);
    await select(mehmet!.name);
    await server.detailArrives(mehmet!.id);
    await server.detailArrives(ayse!.id);
    expect(within(panel()).getByRole('heading', { name: mehmet!.name })).toBeInTheDocument();
    expect(within(panel()).queryByRole('heading', { name: ayse!.name })).not.toBeInTheDocument();
  });

  it('sunucu hata verince "Ayrıntılar yüklenemedi." yazar, başka biri seçilince panel yeniden çalışır', async () => {
    // React yakaladığı hatayı konsola da yazar; testin çıktısını kirletmesin.
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await renderDirectory();
    const server = controlServer();
    await select(ayse!.name);
    await server.detailFails(ayse!.id);
    expect(within(panel()).getByRole('alert')).toHaveTextContent('Ayrıntılar yüklenemedi.');

    await select(mehmet!.name);
    await server.detailArrives(mehmet!.id);
    expect(within(panel()).getByRole('heading', { name: mehmet!.name })).toBeInTheDocument();
  });
});

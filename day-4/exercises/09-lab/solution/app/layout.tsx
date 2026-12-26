import '@fontsource/inter';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FavoriteCount } from './FavoriteCount';
import { FavoritesProvider } from './FavoritesContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ekip Dizini',
};

// Kök layout bir Server Component. FavoritesProvider bir Client Component ama içine Server Component'ler
// (sayfalar) children olarak girebiliyor: Provider onları yalnızca sarıyor, kendisi çizmiyor.
// Layout sayfa değişince yeniden kurulmaz: favoriler liste ile detay arasında gidip gelirken korunur.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <FavoritesProvider>
          <header className="site-header">
            <Link href="/members" className="site-title">
              Ekip Dizini
            </Link>
            <FavoriteCount />
          </header>
          <main className="site-main">{children}</main>
        </FavoritesProvider>
      </body>
    </html>
  );
}

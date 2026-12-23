import Link from 'next/link';
import type { ReactNode } from 'react';

// Her sayfayı saran kök layout. Sayfa değişince layout yeniden kurulmaz, yalnızca {children} değişir.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header>
          <Link href="/members">Ekip Dizini</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

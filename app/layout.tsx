import './styles/index.css';
import type { ReactNode } from 'react';
import Providers from './providers';

export const metadata = {
  title: 'S-Campus',
  description: 'S-Campus bus booking',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

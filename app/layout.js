import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Shell from '@/components/Shell';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-serif' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: 'Aureone One — Time, re-engineered',
  description: 'A luxury titanium smartwatch. Scroll-driven 3D product experience.',
};

export const viewport = { themeColor: '#08080a' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

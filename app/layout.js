import { DM_Sans } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

export const metadata = {
  title: 'MALSON',
  description:
    'Specialized expertise, strategic advisory, and tailored business solutions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} no-scrollbar`}>
      <body className="font-sans bg-white text-[#171B19] antialiased no-scrollbar">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
import type { Metadata } from 'next';
import { Poppins, Kaisei_Tokumin } from 'next/font/google';
import Header from '@/components/Header/Header';
import './globals.css';
import styles from './Home.module.css';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const kaiseiTokumin = Kaisei_Tokumin({
  variable: '--font-kaisei',
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Book a session',
  description: 'Book a session page',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${kaiseiTokumin.variable} antialiased`}
      >
        <div className={styles.layoutDecor}>
          <Header />
          <main className={styles.mainContent}>{children}</main>
        </div>
      </body>
    </html>
  );
}

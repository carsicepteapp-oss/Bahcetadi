import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  title: 'Bahçe Tadı – Cafe & Bistro | Akyazı, Sakarya',
  description: "Bahçe Tadı, Akyazı'da kahvaltıdan tatlıya, kahveden akşam buluşmalarına uzanan lezzet dolu bir deneyim sunan bahçeli, aile dostu kafe-restoran.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={poppins.variable}>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}

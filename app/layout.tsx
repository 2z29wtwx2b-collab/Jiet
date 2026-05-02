import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/app/components/Navbar'
import Footer from "@/app/components/Footer"

export const metadata: Metadata = {
  title: {
    default: 'JIET Jind – Shaping Engineers, Building Futures',
    template: '%s | JIET Jind',
  },
  description:
    'JIET Jind is a premier engineering college affiliated to Kurukshetra University, offering B.Tech programs in CSE, ECE, ME, CE and more.',
  keywords: ['JIET Jind', 'engineering college', 'B.Tech', 'Kurukshetra University', 'KUK', 'Haryana'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
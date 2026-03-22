import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Scrollytelling Portfolio',
  description: 'A Creative Developer Portfolio',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-950 text-white selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

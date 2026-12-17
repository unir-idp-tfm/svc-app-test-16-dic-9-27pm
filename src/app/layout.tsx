import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'app-test-16-dic-9-27pm',
  description: "test 16 diciembre 9:27pm",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

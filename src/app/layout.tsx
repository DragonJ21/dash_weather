import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Weather Dashboard | Real-time Weather Forecast',
  description: 'Beautiful glassmorphic weather dashboard with dynamic backgrounds and 21-day forecasts',
  keywords: 'weather, forecast, dashboard, glassmorphism',
  authors: [{ name: 'Weather Dashboard' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

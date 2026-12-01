import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Petalyx — Benchmark all AI staff',
  description: 'Benchmark the impact of all your AI staff.',
  openGraph: {
    title: 'Petalyx — Benchmark all AI staff',
    description: 'Benchmark the impact of all your AI staff.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Petalyx — Benchmark all AI staff',
    description: 'Benchmark the impact of all your AI staff.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

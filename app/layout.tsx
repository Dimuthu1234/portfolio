import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Portfolio | Full Stack Developer & AI/ML Engineer',
  description: 'Professional portfolio showcasing expertise in AI/ML, MERN stack, Python, and innovative web solutions',
  keywords: 'Full Stack Developer, AI/ML Engineer, React, Node.js, Python, Machine Learning, Portfolio',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Portfolio | Full Stack Developer & AI/ML Engineer',
    description: 'Professional portfolio showcasing expertise in AI/ML, MERN stack, Python, and innovative web solutions',
    type: 'website',
    url: 'https://portfolio.academydsj.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
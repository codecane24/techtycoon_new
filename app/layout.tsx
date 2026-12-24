import type { Metadata } from 'next';
import './globals.css';
import SiteChrome from '@/components/site-chrome';

export const metadata: Metadata = {
  metadataBase: new URL('https://techtycoons.com'),
  title: { default: 'Tech Tycoons | Integrated IT Excellence', template: '%s | Tech Tycoons' },
  description: 'Tech Tycoons helps ambitious businesses modernize IT infrastructure, secure their operations, and scale with trusted enterprise hardware and technology services.',
  keywords: ['IT infrastructure', 'enterprise hardware', 'cloud solutions', 'cybersecurity', 'data center', 'Tech Tycoons'],
  openGraph: { title: 'Tech Tycoons | Integrated IT Excellence', description: 'Your trusted partner for enterprise technology, infrastructure, and growth.', type: 'website', siteName: 'Tech Tycoons' },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><SiteChrome>{children}</SiteChrome></body></html>; }

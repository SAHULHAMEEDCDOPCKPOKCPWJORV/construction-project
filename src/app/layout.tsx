import '@fontsource-variable/archivo/wdth.css'; import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { APP } from '@/lib/config';
export const metadata: Metadata = { title: APP.fullName, description: APP.tagline, robots: { index: false, follow: false }, icons: { apple: '/icons/apple-touch-icon.png' }, appleWebApp: { capable: true, title: APP.name } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b1220' };
export default function Root({ children }: { children: ReactNode }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('plt-theme')||'dark'}catch(e){}" }} /></head><body>{children}</body></html>;
}

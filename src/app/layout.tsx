import '@fontsource-variable/archivo/wdth.css'; import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { APP } from '@/lib/config';
export const metadata: Metadata = { title: APP.fullName, description: APP.tagline, robots: { index: false, follow: false }, icons: { icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }, { url: '/icon.svg?v=3d', type: 'image/svg+xml' }], shortcut: '/favicon.ico', apple: '/icons/apple-touch-icon.png?v=3d' }, appleWebApp: { capable: true, title: APP.name } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f5ea6' };
export default function Root({ children }: { children: ReactNode }) {
  return <html lang="en" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('plt-theme')||'light'}catch(e){}" }} /></head><body>{children}</body></html>;
}

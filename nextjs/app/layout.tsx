import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Linea — Live captions for every call and conversation",
  description: "Linea turns phone calls and the conversations around you into clear live captions. Free for people with hearing loss, private on your phone.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Linea — Live captions for every call and conversation",
    description: "Linea turns phone calls and the conversations around you into clear live captions. Free for people with hearing loss, private on your phone.",
    // Placeholder: put your own 1200x630 preview here (or add app/opengraph-image.png).
    images: ["https://your-domain.example/preview.png"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/hostgrotesk/v5/co3BmWBnlCJ3U42vbbfdwMjZpFjm.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}

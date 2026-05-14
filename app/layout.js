import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dmsans',
  display: 'swap',
});

export const metadata = {
  title: 'PlieX — AI Choreography Generator',
  description:
    'PlieX turns a vibe into a viral routine. Describe your energy, pick a style, and get a full step-by-step choreography for TikTok and Instagram Reels in seconds.',
  keywords: [
    'choreography',
    'AI dance',
    'TikTok dance',
    'Reels choreography',
    'dance generator',
    'PlieX',
  ],
  openGraph: {
    title: 'PlieX — AI Choreography Generator',
    description:
      'Describe a vibe, pick your style — get a full routine in seconds.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#fdf6fb',
};

/**
 * Root layout for the PlieX app. Loads brand fonts and applies the blush
 * background across all routes.
 *
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <body className="bg-blush text-dark-text antialiased">{children}</body>
    </html>
  );
}

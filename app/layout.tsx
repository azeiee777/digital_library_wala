import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import ThemeProvider from '@/components/ThemeProvider'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Digital Library Wala — Premium Silent Study Space Near You',
  description:
    'Join Digital Library Wala — the premium silent study space and digital library. Ultra-fast 100 Mbps WiFi, ergonomic seating, power backup & zero distractions. Perfect for UPSC aspirants, CA students, engineers & professionals.',
  keywords: [
    'digital library wala',
    'digital library',
    'study space near me',
    'silent study room',
    'library with wifi',
    'study room for rent',
    'UPSC study center',
    'digital study hub',
    'silent library near me',
    'study cafe',
    'coworking study space',
  ],
  authors: [{ name: 'Digital Library Wala' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Digital Library Wala — Premium Silent Study Space',
    description:
      'Premium silent study space with 100 Mbps WiFi, ergonomic seating & zero distractions. Plans from ₹99/day.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Digital Library Wala',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Library Wala — Premium Silent Study Space',
    description: 'Your silent sanctuary for peak academic performance. Plans from ₹99/day.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        {/* Blocking script: applies theme class before first paint — no flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('dlw-theme')||'dark';if(t==='dark')document.documentElement.classList.add('dark');}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body className="bg-[#F4F6FF] dark:bg-[#060A16] text-slate-900 dark:text-white antialiased transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}

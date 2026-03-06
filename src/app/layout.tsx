import type { Metadata } from 'next'
import { Playfair_Display, Lato, Montserrat} from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Navbar, Footer, Home } from '@/src/components/layout'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-body',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-navbar',
})

export const metadata: Metadata = {
  title: 'Pan Tolima',
  description: 'Panadería artesanal',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${playfair.variable} ${lato.variable} ${montserrat.variable} font-body bg-gray-500 dark:bg-bark-900 transition-colors duration-300`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Navbar />
          <main>{children}</main>
          {/* <Footer /> */}
        </ThemeProvider>
      </body>
    </html>
  )
}
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

export const metadata: Metadata = {
  title: 'Bura Bar | Brbinj, Dugi Otok',
  description: 'Snack meni',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hr" className={`${geist.variable} h-full`}>
      <body className="h-full font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}

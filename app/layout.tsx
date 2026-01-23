import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Avi Kaufman | Researcher, Software Engineer, Entrepreneur',
  description: 'Personal portfolio of Avi Kaufman - Computer Science, Physics, and Mathematics triple major specializing in quantum computing and software engineering.',
  keywords: ['Avi Kaufman', 'Software Engineer', 'Quantum Computing', 'Physics', 'Mathematics', 'Computer Science'],
  authors: [{ name: 'Avi Kaufman' }],
  openGraph: {
    title: 'Avi Kaufman | Portfolio',
    description: 'Researcher, Software Engineer, and Entrepreneur',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

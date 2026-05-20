import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Yashashwin Reddy | AI/ML Developer',
  description: 'B.Tech Computer Science (AIML) student passionate about building AI-driven applications and solving real-world problems using modern technologies.',
  keywords: ['AI', 'Machine Learning', 'Web Development', 'Python', 'React', 'LLMs', 'NLP'],
  authors: [{ name: 'Keshireddy Yashashwin Reddy' }],
  openGraph: {
    title: 'Yashashwin Reddy | AI/ML Developer',
    description: 'Building Intelligent Systems with AI & Machine Learning',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#0f0f1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

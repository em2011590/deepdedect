import type { Metadata } from 'next'
import Providers from './providers'
import { Navbar } from '@/components/Navbar'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import './globals.css'

export const metadata: Metadata = {
  title: 'DeepScan - AI Deepfake Detector',
  description: 'Detect deepfakes with AI-powered analysis',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getServerSession(authOptions)

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-900 dark:text-white antialiased font-sans"
      >
        <Providers session={session}>
          <Navbar />
          <div className="flex flex-col min-h-screen pt-16 md:pt-20">{children}</div>
        </Providers>
      </body>
    </html>
  )
}

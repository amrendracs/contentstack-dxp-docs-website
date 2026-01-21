import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contentstack DXP | Composable Digital Experience Platform',
  description: 'Build, manage, and deliver extraordinary digital experiences with Contentstack\'s composable DXP. Headless CMS, personalization, and AI-powered content management.',
  keywords: 'DXP, Digital Experience Platform, Headless CMS, Contentstack, Content Management, Personalization, Composable',
  authors: [{ name: 'Contentstack' }],
  openGraph: {
    title: 'Contentstack DXP | Composable Digital Experience Platform',
    description: 'Build extraordinary digital experiences with Contentstack\'s composable DXP',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}

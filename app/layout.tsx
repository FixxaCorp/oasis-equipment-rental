import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Oasis Equipment Rental | Construction & Moving Equipment | Morro Bay, CA',
  description: 'Professional equipment rental services in Morro Bay and Los Osos. Construction tools, moving trucks, trailers, lumber, and more. Two convenient Central Coast locations.',
  keywords: 'equipment rental, construction tools, moving trucks, trailers, lumber, Morro Bay, Los Osos, Central Coast',
  openGraph: {
    title: 'Oasis Equipment Rental',
    description: 'Professional equipment rental services on the Central Coast',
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
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
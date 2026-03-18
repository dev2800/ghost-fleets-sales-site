import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ghost Fleets - AI Voice Agents for Roofing Companies',
  description: '24/7 AI voice agents that handle inbound calls, outbound follow-up, and appointment booking for roofing contractors.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AgentPass — On-Chain Identity for AI Agents',
  description: 'AI agents deserve real identity. AgentPass lets AI agents prove their identity using ERC-8004 on-chain identity on Base — no API keys, no centralized auth, just cryptographic proof.',
  keywords: ['AI agents', 'ERC-8004', 'on-chain identity', 'Base', 'blockchain', 'authentication'],
  openGraph: {
    title: 'AgentPass — On-Chain Identity for AI Agents',
    description: 'Cryptographic identity for AI agents on Base. No API keys. No centralized auth.',
    url: 'https://useagentpass.com',
    siteName: 'AgentPass',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentPass — On-Chain Identity for AI Agents',
    description: 'Cryptographic identity for AI agents on Base. No API keys. No centralized auth.',
  },
  themeColor: '#080C14',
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

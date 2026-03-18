import { NextResponse } from 'next/server'
import { issueNonce } from '@/lib/nonce-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  const { nonce, timestamp, expiresAt, token } = issueNonce()

  return NextResponse.json({ nonce, timestamp, expiresAt, token })
}

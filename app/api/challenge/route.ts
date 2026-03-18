import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { storeNonce } from '@/lib/nonce-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  const nonce = randomUUID()
  const timestamp = Math.floor(Date.now() / 1000)
  const expiresAt = timestamp + 300 // 5 minutes

  storeNonce({ nonce, timestamp, expiresAt, used: false })

  return NextResponse.json({ nonce, timestamp, expiresAt })
}

import { NextResponse } from 'next/server'
import { REGISTRY_ADDRESS, VERIFIER_ADDRESS } from '@/lib/contracts'

export const runtime = 'nodejs'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    contracts: {
      registry: REGISTRY_ADDRESS,
      verifier: VERIFIER_ADDRESS,
    },
    chainId: 8453,
    chain: 'Base Mainnet',
    timestamp: Math.floor(Date.now() / 1000),
  })
}

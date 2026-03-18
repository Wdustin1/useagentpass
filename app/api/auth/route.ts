import { NextRequest, NextResponse } from 'next/server'
import { createPublicClient, http, type Address } from 'viem'
import { base } from 'viem/chains'
import { verifyNonce } from '@/lib/nonce-store'
import { signAgentJWT } from '@/lib/jwt'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const VERIFIER_ADDRESS = (process.env.VERIFIER_ADDRESS ?? '0xb9305BD41BBB9F6B34682BE4ab70410228ED7C3F') as Address
const RPC_URL = process.env.RPC_URL ?? 'https://mainnet.base.org'

const VERIFIER_ABI = [
  {
    type: 'function' as const,
    name: 'verify',
    inputs: [
      { name: 'agentId', type: 'uint256' as const },
      { name: 'service', type: 'string' as const },
      { name: 'nonce', type: 'string' as const },
      { name: 'timestamp', type: 'uint256' as const },
      { name: 'signature', type: 'bytes' as const },
    ],
    outputs: [
      { name: 'valid', type: 'bool' as const },
      { name: 'agentWallet', type: 'address' as const },
      { name: 'returnedAgentId', type: 'uint256' as const },
    ],
    stateMutability: 'view' as const,
  },
] as const

interface AuthBody {
  agentId: string
  agentAddress: string
  nonce: string
  token: string   // HMAC-signed nonce token from /api/challenge
  signature: string
}

export async function POST(req: NextRequest) {
  let body: AuthBody
  try {
    body = (await req.json()) as AuthBody
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { agentId, agentAddress, nonce, token, signature } = body

  if (!agentId || !agentAddress || !nonce || !token || !signature) {
    return NextResponse.json(
      { error: 'Missing required fields: agentId, agentAddress, nonce, token, signature' },
      { status: 400 }
    )
  }

  // Verify the nonce token (stateless HMAC verification)
  const nonceEntry = verifyNonce(nonce, token)
  if (!nonceEntry) {
    return NextResponse.json({ error: 'Invalid or expired nonce token' }, { status: 401 })
  }

  // Verify on-chain via AgentPassVerifier
  const client = createPublicClient({ chain: base, transport: http(RPC_URL) })

  try {
    const [valid, , returnedAgentId] = await client.readContract({
      address: VERIFIER_ADDRESS,
      abi: VERIFIER_ABI,
      functionName: 'verify',
      args: [
        BigInt(agentId),
        'useagentpass',
        nonce,
        BigInt(nonceEntry.timestamp),
        signature as `0x${string}`,
      ],
    })

    if (!valid) {
      return NextResponse.json(
        { error: 'On-chain verification failed — invalid signature or unregistered agent' },
        { status: 401 }
      )
    }

    const jwtToken = signAgentJWT({
      agentId: Number(returnedAgentId),
      agentAddress,
    })

    return NextResponse.json({
      token: jwtToken,
      agentId: returnedAgentId.toString(),
      agentAddress,
      expiresIn: 3600,
    })
  } catch (err) {
    console.error('Verifier error:', err)
    return NextResponse.json({ error: 'On-chain verification error' }, { status: 500 })
  }
}

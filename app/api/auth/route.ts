import { NextRequest, NextResponse } from 'next/server'
import { verifyMessage, type Address, type Hex } from 'viem'
import { getPublicClient, REGISTRY_ADDRESS, REGISTRY_ABI } from '@/lib/contracts'
import { consumeNonce } from '@/lib/nonce-store'
import { signAgentJWT } from '@/lib/jwt'

export const runtime = 'nodejs'

interface AuthRequestBody {
  agentId: number
  agentAddress: string
  nonce: string
  signature: string
}

function buildChallengeMessage(agentId: number, nonce: string, timestamp: number): string {
  return [
    'AgentPass Authentication',
    `agentId: ${agentId}`,
    `nonce: ${nonce}`,
    `timestamp: ${timestamp}`,
  ].join('\n')
}

export async function POST(req: NextRequest) {
  let body: AuthRequestBody
  try {
    body = (await req.json()) as AuthRequestBody
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { agentId, agentAddress, nonce, signature } = body

  if (!agentId || !agentAddress || !nonce || !signature) {
    return NextResponse.json(
      { error: 'Missing required fields: agentId, agentAddress, nonce, signature' },
      { status: 400 }
    )
  }

  // Consume the nonce (validates it exists, not expired, not used)
  const nonceEntry = consumeNonce(nonce)
  if (!nonceEntry) {
    return NextResponse.json(
      { error: 'Invalid, expired, or already-used nonce' },
      { status: 401 }
    )
  }

  // Reconstruct the message the agent should have signed
  const message = buildChallengeMessage(agentId, nonce, nonceEntry.timestamp)

  // Verify the signature locally using viem
  let sigValid = false
  try {
    sigValid = await verifyMessage({
      address: agentAddress as Address,
      message,
      signature: signature as Hex,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid signature format' }, { status: 401 })
  }

  if (!sigValid) {
    return NextResponse.json({ error: 'Signature verification failed' }, { status: 401 })
  }

  // Verify on-chain: check the agent's registered address matches
  try {
    const client = getPublicClient()
    const registeredOwner = await client.readContract({
      address: REGISTRY_ADDRESS,
      abi: REGISTRY_ABI,
      functionName: 'ownerOf',
      args: [BigInt(agentId)],
    })

    if (registeredOwner.toLowerCase() !== agentAddress.toLowerCase()) {
      return NextResponse.json(
        { error: 'Agent address does not match on-chain registration' },
        { status: 401 }
      )
    }
  } catch (err) {
    // If the registry call fails (e.g. agent not registered), deny access
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { error: `On-chain verification failed: ${message}` },
      { status: 401 }
    )
  }

  // Issue JWT
  const token = signAgentJWT({ agentId, agentAddress })

  return NextResponse.json({ token, agentId, agentAddress })
}

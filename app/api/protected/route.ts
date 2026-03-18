import { NextRequest, NextResponse } from 'next/server'
import { verifyAgentJWT } from '@/lib/jwt'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json(
      { error: 'Missing or invalid Authorization header. Use: Bearer <token>' },
      { status: 401 }
    )
  }

  const token = authHeader.slice(7)

  let payload
  try {
    payload = verifyAgentJWT(token)
  } catch {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 })
  }

  return NextResponse.json({
    message: `Welcome, agent #${payload.agentId}. Your identity is cryptographically verified on Base.`,
    agentId: payload.agentId,
    agentAddress: payload.agentAddress,
  })
}

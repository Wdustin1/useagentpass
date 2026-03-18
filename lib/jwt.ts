import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET ?? 'agentpass-dev-secret'
const JWT_EXPIRY = '1h'

export interface AgentJWTPayload {
  agentId: number
  agentAddress: string
  iat?: number
  exp?: number
}

export function signAgentJWT(payload: Omit<AgentJWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRY })
}

export function verifyAgentJWT(token: string): AgentJWTPayload {
  return jwt.verify(token, JWT_SECRET) as AgentJWTPayload
}

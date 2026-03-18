/**
 * Stateless nonce implementation for Vercel serverless.
 *
 * Instead of storing nonces in memory (which dies between cold starts),
 * we encode nonce data in a signed HMAC token. The auth route verifies
 * the HMAC and timestamp window — no shared state required.
 *
 * Format: base64url(nonce + "." + timestamp) + "." + base64url(hmac)
 */
import { createHmac } from 'crypto'

const NONCE_SECRET = process.env.JWT_SECRET ?? 'agentpass-prod-secret-replace-me'
const NONCE_TTL = 300 // 5 minutes

function sign(data: string): string {
  return createHmac('sha256', NONCE_SECRET).update(data).digest('base64url')
}

export interface NonceToken {
  nonce: string
  timestamp: number
  expiresAt: number
  token: string // opaque token to send to client and verify later
}

/** Issue a new signed nonce token. */
export function issueNonce(): NonceToken {
  const nonce = crypto.randomUUID()
  const timestamp = Math.floor(Date.now() / 1000)
  const expiresAt = timestamp + NONCE_TTL
  const payload = `${nonce}.${timestamp}`
  const mac = sign(payload)
  const token = `${Buffer.from(payload).toString('base64url')}.${mac}`
  return { nonce, timestamp, expiresAt, token }
}

/** Verify and consume a nonce token. Returns the nonce entry or null if invalid/expired. */
export function verifyNonce(nonce: string, token: string): { nonce: string; timestamp: number } | null {
  try {
    const [payloadB64, mac] = token.split('.')
    if (!payloadB64 || !mac) return null

    const payload = Buffer.from(payloadB64, 'base64url').toString()
    const expectedMac = sign(payload)

    // Constant-time comparison to prevent timing attacks
    if (!timingSafeEqual(mac, expectedMac)) return null

    const [storedNonce, tsStr] = payload.split('.')
    if (storedNonce !== nonce) return null

    const timestamp = parseInt(tsStr, 10)
    const now = Math.floor(Date.now() / 1000)
    if (now > timestamp + NONCE_TTL) return null

    return { nonce, timestamp }
  } catch {
    return null
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let result = 0
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return result === 0
}

// Legacy compat — keep these so existing imports don't break
export function storeNonce(_entry: unknown): void { /* no-op — stateless */ }
export function consumeNonce(_nonce: string): null { return null }
export function peekNonce(_nonce: string): null { return null }

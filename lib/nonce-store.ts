interface NonceEntry {
  nonce: string
  timestamp: number
  expiresAt: number
  used: boolean
}

// In-memory store for demo — resets on restart
const store = new Map<string, NonceEntry>()

export function storeNonce(entry: NonceEntry): void {
  store.set(entry.nonce, entry)
  // Clean up expired nonces periodically
  if (Math.random() < 0.1) {
    const now = Math.floor(Date.now() / 1000)
    for (const [key, val] of store.entries()) {
      if (val.expiresAt < now) store.delete(key)
    }
  }
}

export function consumeNonce(nonce: string): NonceEntry | null {
  const entry = store.get(nonce)
  if (!entry) return null
  const now = Math.floor(Date.now() / 1000)
  if (entry.expiresAt < now) {
    store.delete(nonce)
    return null
  }
  if (entry.used) return null
  entry.used = true
  store.set(nonce, entry)
  return entry
}

export function peekNonce(nonce: string): NonceEntry | null {
  return store.get(nonce) ?? null
}

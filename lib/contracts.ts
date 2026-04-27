import { createPublicClient, http, type Address } from 'viem'
import { base } from 'viem/chains'

export const REGISTRY_ADDRESS: Address = (process.env.REGISTRY_ADDRESS as Address) ?? '0x159E776Dc47C745a4a78857C3ca37CdEEbbb8C84'
export const VERIFIER_ADDRESS: Address = (process.env.VERIFIER_ADDRESS as Address) ?? '0xb9305BD41BBB9F6B34682BE4ab70410228ED7C3F'
export const RPC_URL = process.env.RPC_URL ?? 'https://mainnet.base.org'

export const REGISTRY_ABI = [
  {
    inputs: [{ internalType: 'uint256', name: 'agentId', type: 'uint256' }],
    name: 'register',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'agentWallet', type: 'address' },
      { internalType: 'string', name: 'scope', type: 'string' },
      { internalType: 'uint256', name: 'expiresAt', type: 'uint256' },
    ],
    name: 'issueCredential',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'agentWallet', type: 'address' },
      { internalType: 'string', name: 'scope', type: 'string' },
    ],
    name: 'hasCredential',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'agentWallet', type: 'address' },
      { internalType: 'string', name: 'scope', type: 'string' },
    ],
    name: 'getCredential',
    outputs: [
      {
        components: [
          { internalType: 'address', name: 'issuer', type: 'address' },
          { internalType: 'string', name: 'scope', type: 'string' },
          { internalType: 'uint256', name: 'issuedAt', type: 'uint256' },
          { internalType: 'uint256', name: 'expiresAt', type: 'uint256' },
          { internalType: 'bool', name: 'revoked', type: 'bool' },
        ],
        internalType: 'struct AgentPassRegistry.Credential',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'agentId', type: 'uint256' }],
    name: 'getAgentWallet',
    outputs: [{ internalType: 'address', name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'address', name: 'wallet', type: 'address' }],
    name: 'getAgentId',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: 'uint256', name: 'agentId', type: 'uint256' },
      { indexed: true, internalType: 'address', name: 'wallet', type: 'address' },
    ],
    name: 'AgentRegistered',
    type: 'event',
  },
] as const

export const VERIFIER_ABI = [
  {
    inputs: [
      { internalType: 'uint256', name: 'agentId', type: 'uint256' },
      { internalType: 'string', name: 'service', type: 'string' },
      { internalType: 'string', name: 'nonce', type: 'string' },
      { internalType: 'uint256', name: 'timestamp', type: 'uint256' },
      { internalType: 'bytes', name: 'signature', type: 'bytes' },
    ],
    name: 'verify',
    outputs: [
      { internalType: 'bool', name: 'valid', type: 'bool' },
      { internalType: 'address', name: 'agentWallet', type: 'address' },
      { internalType: 'uint256', name: 'returnedAgentId', type: 'uint256' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const

export function getPublicClient() {
  return createPublicClient({
    chain: base,
    transport: http(RPC_URL),
  })
}
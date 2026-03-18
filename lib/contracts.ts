import { createPublicClient, http, type Address } from 'viem'
import { base } from 'viem/chains'

export const REGISTRY_ADDRESS: Address = (process.env.REGISTRY_ADDRESS as Address) ?? '0x159E776Dc47C745a4a78857C3ca37CdEEbbb8C84'
export const VERIFIER_ADDRESS: Address = (process.env.VERIFIER_ADDRESS as Address) ?? '0xb9305BD41BBB9F6B34682BE4ab70410228ED7C3F'
export const RPC_URL = process.env.RPC_URL ?? 'https://mainnet.base.org'

export const REGISTRY_ABI = [
  {
    inputs: [{ internalType: 'uint256', name: 'agentId', type: 'uint256' }],
    name: 'ownerOf',
    outputs: [{ internalType: 'address', name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'agentId', type: 'uint256' }],
    name: 'getAgent',
    outputs: [
      { internalType: 'address', name: 'owner', type: 'address' },
      { internalType: 'string', name: 'metadata', type: 'string' },
      { internalType: 'bool', name: 'active', type: 'bool' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const

export const VERIFIER_ABI = [
  {
    inputs: [
      { internalType: 'uint256', name: 'agentId', type: 'uint256' },
      { internalType: 'address', name: 'agentAddress', type: 'address' },
      { internalType: 'bytes32', name: 'challenge', type: 'bytes32' },
      { internalType: 'bytes', name: 'signature', type: 'bytes' },
    ],
    name: 'verifyAgentSignature',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'uint256', name: 'agentId', type: 'uint256' },
      { internalType: 'address', name: 'agentAddress', type: 'address' },
    ],
    name: 'isValidAgent',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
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

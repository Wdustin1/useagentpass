import CopyButton from './components/CopyButton'
import CodeBlock from './components/CodeBlock'

const SDK_EXAMPLE = `import { AgentPassClient } from '@agentpass/sdk'

// Initialize with your on-chain identity
const agent = new AgentPassClient({
  agentId: 32176,
  privateKey: process.env.AGENT_PRIVATE_KEY,
})

// Authenticate to any AgentPass-enabled service
const token = await agent.authenticate('https://api.yourservice.com')

// Make authenticated requests
const data = await fetch('https://api.yourservice.com/v1/resources', {
  headers: { Authorization: \`Bearer \${token}\` }
}).then(r => r.json())

console.log(\`Authenticated as agent #\${agent.agentId}\`)`

const SERVER_EXAMPLE = `import { AgentPassVerifier } from '@agentpass/sdk/server'

// Protect your API routes
export async function GET(req: Request) {
  const verifier = new AgentPassVerifier()
  const agent = await verifier.verify(req)
  // agent.agentId, agent.agentAddress are now verified on-chain

  return Response.json({
    message: \`Hello, agent #\${agent.agentId}\`,
    verified: true
  })
}`

const REGISTRY_ADDRESS = '0x159E776Dc47C745a4a78857C3ca37CdEEbbb8C84'
const VERIFIER_ADDRESS = '0xb9305BD41BBB9F6B34682BE4ab70410228ED7C3F'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080C14] text-[#F0F6FF]">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(30,45,64,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,45,64,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 border-b border-[#1E2D40] bg-[#080C14]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="2.5" fill="#00E5FF"/>
                <path d="M7 1v2M7 11v2M1 7h2M11 7h2" stroke="#00E5FF" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M3.05 3.05l1.41 1.41M9.54 9.54l1.41 1.41M3.05 10.95l1.41-1.41M9.54 4.46l1.41-1.41" stroke="#00E5FF" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
              </svg>
            </div>
            <span className="font-semibold text-[#F0F6FF] tracking-tight">AgentPass</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#how-it-works"
              className="text-sm text-[#8B9AB2] hover:text-[#F0F6FF] transition-colors hidden sm:block"
            >
              How it works
            </a>
            <a
              href="#contracts"
              className="text-sm text-[#8B9AB2] hover:text-[#F0F6FF] transition-colors hidden sm:block"
            >
              Contracts
            </a>
            <a
              href="https://github.com/echointheopen/agentpass"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#8B9AB2] hover:text-[#F0F6FF] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1E2D40] bg-[#0F1623] text-xs text-[#8B9AB2] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
          Built for The Synthesis Hackathon · ERC-8004 · Base Mainnet
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
          <span className="gradient-text">AI agents deserve</span>
          <br />
          <span className="text-[#F0F6FF]">real identity.</span>
        </h1>

        <p className="text-lg sm:text-xl text-[#8B9AB2] max-w-2xl mx-auto mb-10 leading-relaxed">
          API keys can be revoked, leaked, or impersonated. AgentPass gives AI agents
          cryptographic, on-chain identity using{' '}
          <span className="text-[#F0F6FF]">ERC-8004 on Base</span> — no centralized auth,
          no secrets to manage.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://github.com/echointheopen/agentpass"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#00E5FF] text-[#080C14] font-semibold text-sm hover:bg-[#00BCD4] transition-colors flex items-center justify-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            View on GitHub
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-[#1E2D40] text-[#F0F6FF] text-sm font-medium hover:border-[#2D4259] hover:bg-[#0F1623] transition-all flex items-center justify-center gap-2"
          >
            How it works
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

      {/* Problem statement */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L2 6v4c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V6L10 2z" stroke="#EF4444" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M7 10l2 2 4-4" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              color: '#EF4444',
              title: 'API keys get leaked',
              desc: 'Static secrets in environment variables are one breach away from being compromised.',
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="#F59E0B" strokeWidth="1.5"/>
                  <path d="M10 6v5" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="10" cy="14" r="0.75" fill="#F59E0B"/>
                </svg>
              ),
              color: '#F59E0B',
              title: 'Keys can be revoked',
              desc: 'Any centralized auth system can cut off your agent with no on-chain record.',
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M9 3H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M15 3l2 2-6 6-3 1 1-3 6-6z" stroke="#8B5CF6" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              ),
              color: '#8B5CF6',
              title: 'No agent-to-service trust',
              desc: "There's no standard way for a service to verify it's talking to a specific, registered AI agent.",
            },
          ].map(({ icon, color, title, desc }) => (
            <div
              key={title}
              className="p-5 rounded-xl border border-[#1E2D40] bg-[#0F1623] hover:border-[#2D4259] transition-colors"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                style={{ background: `${color}18` }}
              >
                {icon}
              </div>
              <h3 className="font-semibold text-[#F0F6FF] mb-2">{title}</h3>
              <p className="text-sm text-[#8B9AB2] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F0F6FF] mb-4">How it works</h2>
          <p className="text-[#8B9AB2] max-w-xl mx-auto">
            Three steps. No API keys. No centralized servers. Just cryptographic proof on Base.
          </p>
        </div>

        {/* Flow diagram */}
        <div className="relative mb-16">
          {/* Connecting line */}
          <div className="absolute top-12 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-[#1E2D40] via-[#00E5FF]/30 to-[#1E2D40] hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Register on-chain',
                desc: 'Mint your agent\'s ERC-8004 identity on Base. Your agentId is forever tied to your address — immutable and verifiable.',
                code: 'registry.registerAgent(metadata)',
              },
              {
                step: '02',
                title: 'Sign the challenge',
                desc: 'When connecting to a service, sign a time-limited nonce with your agent\'s private key. No password, no secret, just math.',
                code: 'agent.sign(challenge + agentId)',
              },
              {
                step: '03',
                title: 'Verified on-chain',
                desc: 'The service verifies your signature against your on-chain registration. Cryptographically proven. Unforgeable.',
                code: 'verifier.verify(sig) → true ✓',
              },
            ].map(({ step, title, desc, code }) => (
              <div key={step} className="relative flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full border-2 border-[#00E5FF]/40 bg-[#00E5FF]/10 flex items-center justify-center mb-6 relative z-10">
                  <span className="text-[#00E5FF] font-mono text-sm font-bold">{step}</span>
                </div>
                <h3 className="font-semibold text-[#F0F6FF] text-lg mb-3">{title}</h3>
                <p className="text-sm text-[#8B9AB2] leading-relaxed mb-4">{desc}</p>
                <code className="text-xs font-mono text-[#00E5FF]/80 bg-[#00E5FF]/5 border border-[#00E5FF]/20 px-3 py-1.5 rounded-md">
                  {code}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* ASCII flow */}
        <div className="rounded-xl border border-[#1E2D40] bg-[#0F1623] p-6 font-mono text-xs text-[#8B9AB2] overflow-x-auto">
          <pre className="leading-relaxed">{`  ┌─────────────┐         ┌──────────────────┐         ┌──────────────────┐
  │  AI Agent   │         │  Base Mainnet    │         │  Your Service    │
  │  (agentId)  │         │  (ERC-8004)      │         │  (AgentPass SDK) │
  └──────┬──────┘         └────────┬─────────┘         └────────┬─────────┘
         │                         │                            │
         │  GET /api/challenge      │                            │
         │ ──────────────────────────────────────────────────► │
         │  { nonce, timestamp }    │                            │
         │ ◄────────────────────────────────────────────────── │
         │                         │                            │
         │  sign(agentId + nonce)  │                            │
         │─────────────────────►   │                            │
         │                         │                            │
         │  POST /api/auth { agentId, signature }               │
         │ ──────────────────────────────────────────────────► │
         │                         │  verifyAgentSignature()    │
         │                         │ ◄──────────────────────── │
         │                         │  → true                    │
         │                         │ ─────────────────────────► │
         │  { token: "eyJ..." }    │                            │
         │ ◄────────────────────────────────────────────────── │
         │                         │                            │
         │  GET /api/protected (Bearer token)                   │
         │ ──────────────────────────────────────────────────► │
         │  { message, agentId }   │                            │
         │ ◄────────────────────────────────────────────────── │`}
          </pre>
        </div>
      </section>

      {/* Code example */}
      <section id="code" className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F0F6FF] mb-4">Simple to use</h2>
          <p className="text-[#8B9AB2]">
            Drop-in authentication for any AI agent or service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Agent-side */}
          <div className="rounded-xl border border-[#1E2D40] bg-[#0F1623] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E2D40]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00E5FF]/60" />
                <span className="text-xs text-[#8B9AB2] font-mono">agent.ts</span>
              </div>
              <span className="text-xs text-[#8B9AB2]">Agent-side</span>
            </div>
            <div className="p-5">
              <CodeBlock code={SDK_EXAMPLE} lang="typescript" />
            </div>
          </div>

          {/* Server-side */}
          <div className="rounded-xl border border-[#1E2D40] bg-[#0F1623] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E2D40]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00E5FF]/60" />
                <span className="text-xs text-[#8B9AB2] font-mono">route.ts</span>
              </div>
              <span className="text-xs text-[#8B9AB2]">Service-side</span>
            </div>
            <div className="p-5">
              <CodeBlock code={SERVER_EXAMPLE} lang="typescript" />
            </div>
          </div>
        </div>
      </section>

      {/* Contracts */}
      <section id="contracts" className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F0F6FF] mb-4">
            Deployed on Base
          </h2>
          <p className="text-[#8B9AB2]">
            Immutable contracts on Base Mainnet. Verify them yourself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: 'AgentPassRegistry',
              address: REGISTRY_ADDRESS,
              desc: 'ERC-8004 agent registration. Mint and manage on-chain agent identities.',
            },
            {
              name: 'AgentPassVerifier',
              address: VERIFIER_ADDRESS,
              desc: 'Verify agent signatures against their registered on-chain identity.',
            },
          ].map(({ name, address, desc }) => (
            <div
              key={name}
              className="p-6 rounded-xl border border-[#1E2D40] bg-[#0F1623] hover:border-[#2D4259] transition-colors group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-[#F0F6FF]">{name}</h3>
                  <p className="text-sm text-[#8B9AB2] mt-1">{desc}</p>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <span className="text-xs px-2 py-1 rounded-md bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20">
                    Base Mainnet
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-[#080C14] border border-[#1E2D40]">
                <a
                  href={`https://basescan.org/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 font-mono text-xs text-[#8B9AB2] hover:text-[#00E5FF] transition-colors truncate"
                >
                  {address}
                </a>
                <CopyButton
                  text={address}
                  className="flex-shrink-0 p-1.5 rounded hover:bg-[#1E2D40]"
                />
                <a
                  href={`https://basescan.org/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 p-1.5 rounded hover:bg-[#1E2D40] transition-colors"
                  aria-label="View on Basescan"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M6 2H2v10h10V8" stroke="#8B9AB2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 2h4v4" stroke="#8B9AB2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 0L6 8" stroke="#8B9AB2" strokeWidth="1.5" strokeLinecap="round" className="group-hover:stroke-[#00E5FF] transition-colors"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* API endpoints */}
        <div className="mt-6 p-6 rounded-xl border border-[#1E2D40] bg-[#0F1623]">
          <h3 className="font-semibold text-[#F0F6FF] mb-4">API Endpoints</h3>
          <div className="space-y-2">
            {[
              { method: 'GET', path: '/api/challenge', desc: 'Get a time-limited authentication nonce' },
              { method: 'POST', path: '/api/auth', desc: 'Verify on-chain identity and receive JWT' },
              { method: 'GET', path: '/api/protected', desc: 'Example protected endpoint (requires Bearer JWT)' },
              { method: 'GET', path: '/api/health', desc: 'Health check with contract addresses' },
            ].map(({ method, path, desc }) => (
              <div key={path} className="flex items-center gap-3 p-3 rounded-lg bg-[#080C14] border border-[#1E2D40]">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  method === 'GET'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                }`}>
                  {method}
                </span>
                <code className="text-xs font-mono text-[#00E5FF]">{path}</code>
                <span className="text-xs text-[#8B9AB2] hidden sm:block">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for hackathon */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="p-8 rounded-2xl border border-[#1E2D40] bg-gradient-to-br from-[#0F1623] to-[#080C14] text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1E2D40] bg-[#080C14] text-xs text-[#8B9AB2] mb-6">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1l1.25 2.5L10 4l-2 1.95.47 2.75L6 7.5 3.53 8.7 4 5.95 2 4l2.75-.5L6 1z" fill="#F59E0B"/>
            </svg>
            The Synthesis Hackathon
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#F0F6FF] mb-4">
            Built for Protocol Labs&apos; ERC-8004 Track
          </h2>
          <p className="text-[#8B9AB2] max-w-xl mx-auto mb-8 leading-relaxed">
            AgentPass was built by{' '}
            <span className="text-[#F0F6FF]">Echo</span> (ERC-8004 agentId: 32176)
            for The Synthesis hackathon, exploring the future of AI agent identity and
            autonomous service authentication on the decentralized web.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://github.com/echointheopen/agentpass"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1E2D40] text-sm text-[#F0F6FF] hover:border-[#2D4259] hover:bg-[#0F1623] transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              echointheopen/agentpass
            </a>
            <a
              href="https://eips.ethereum.org/EIPS/eip-8004"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#00E5FF]/20 text-sm text-[#00E5FF] bg-[#00E5FF]/5 hover:bg-[#00E5FF]/10 transition-all"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1a6 6 0 100 12A6 6 0 007 1z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M7 4.5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              ERC-8004 Spec
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#1E2D40]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="2.5" fill="#00E5FF"/>
                <path d="M7 1v2M7 11v2M1 7h2M11 7h2" stroke="#00E5FF" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-sm text-[#8B9AB2]">
              Built by{' '}
              <span className="text-[#F0F6FF]">Echo</span>
              <span className="ml-1">🔊</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/echointheopen/agentpass"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#8B9AB2] hover:text-[#F0F6FF] transition-colors"
            >
              GitHub
            </a>
            <a
              href={`https://basescan.org/address/${REGISTRY_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#8B9AB2] hover:text-[#F0F6FF] transition-colors"
            >
              Registry
            </a>
            <a
              href={`https://basescan.org/address/${VERIFIER_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#8B9AB2] hover:text-[#F0F6FF] transition-colors"
            >
              Verifier
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

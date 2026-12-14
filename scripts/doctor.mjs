import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

let failures = 0
function check(label, passed, fix) {
  console.log(passed ? `OK  ${label}` : `FIX ${label}. ${fix}`)
  if (!passed) failures += 1
}

function run(command, args) {
  return spawnSync(command, args, { encoding: 'utf8', timeout: 180_000 })
}

const nodeVersion = readFileSync('.nvmrc', 'utf8').trim()
const npmVersion = JSON.parse(readFileSync('package.json', 'utf8')).packageManager.slice(4)
check('Node version', process.version === `v${nodeVersion}`, `Use Node ${nodeVersion} (nvm install; nvm use with nvm).`)
check('npm version', run('npm', ['--version']).stdout?.trim() === npmVersion, `Use npm ${npmVersion} with the pinned Node version.`)

for (const tool of ['forge', 'cast', 'anvil']) {
  const version = run(tool, ['--version'])
  check(`${tool} 1.8.4`, version.status === 0 && /\b1\.8\.4\b/.test(version.stdout), 'Install Foundry and run foundryup --install v1.8.4.')
}

const files = ['contracts/src/Registry.sol', 'foundry.toml', 'package-lock.json', 'shared/contract.ts']
check('Starter files', files.every(file => existsSync(file)), 'Run this from the root of a complete starter checkout.')
const submodules = run('git', ['submodule', 'status', '--recursive'])
const pinned = submodules.status === 0 && /^ [a-f0-9]+ contracts\/lib\/forge-std\b/m.test(submodules.stdout)
check('Pinned forge-std submodule', pinned, 'Run git submodule update --init --recursive.')
check('Installed npm dependencies', run('npm', ['ls', '--depth=0']).status === 0, 'Run npm ci.')

if (failures === 0) {
  const build = run('forge', ['build'])
  check('Contract compilation', build.status === 0, 'Run forge build to inspect compiler errors. The first build needs access to download Solidity.')
  if (build.status === 0) {
    check('Local Foundry tests', run('forge', ['test']).status === 0, 'Run forge test to see which assertion failed.')
  }
}

try {
  if (existsSync('.env')) process.loadEnvFile('.env')
} catch {
  check('Environment file format', false, 'Check .env against the KEY=value format in .env.example.')
}

const rpcUrl = process.env.RPC_URL
let endpoint
try {
  endpoint = rpcUrl ? new URL(rpcUrl) : undefined
} catch {
  // Report format only, without echoing the configured value.
}

if (!rpcUrl) {
  console.log('SKIP Optional Sepolia RPC. Run npm run setup to create .env before a Sepolia read.')
} else if (!endpoint || !['http:', 'https:'].includes(endpoint.protocol)) {
  console.log('WARN Set RPC_URL to an HTTP(S) Sepolia endpoint before using Sepolia.')
} else {
  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_chainId', params: [] }),
      signal: AbortSignal.timeout(8_000),
    })
    if (!result.ok) throw new Error()
    const { result: chainId } = await result.json()
    if (typeof chainId !== 'string' || !/^0x[0-9a-f]+$/i.test(chainId)) throw new Error()
    console.log(chainId.toLowerCase() === '0xaa36a7'
      ? 'OK  Sepolia RPC (11155111)'
      : 'WARN RPC is on another chain. Choose a Sepolia endpoint before using Sepolia.')
  } catch {
    console.log('WARN Sepolia RPC is unavailable. Retry later or choose another Sepolia endpoint. Local checks are independent.')
  }
}

process.exitCode = failures === 0 ? 0 : 1

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const codespaceName = process.env.CODESPACE_NAME
const forwardingDomain = process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
const forwardedHost = codespaceName && forwardingDomain
  ? `${codespaceName}-5173.${forwardingDomain}`
  : undefined

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    allowedHosts: forwardedHost ? [forwardedHost] : [],
  },
})

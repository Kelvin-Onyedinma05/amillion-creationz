import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The chat preview reaches this dev server through a per-session hostname.
// Pass it in the environment (never commit an allow-all and never turn off the check).
const extraHosts = [
  ...(process.env.VITE_ALLOWED_HOSTS || '').split(','),
  ...(process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS || '').split(','),
]
  .map((h) => h.trim())
  .filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3003,
    strictPort: false,
    allowedHosts: extraHosts.length ? extraHosts : undefined,
  },
  preview: {
    host: '0.0.0.0',
    port: 3003,
    strictPort: false,
    allowedHosts: extraHosts.length ? extraHosts : undefined,
  },
})

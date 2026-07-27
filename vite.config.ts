import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use '/repo-name/' for project sites (username.github.io/repo-name)
// Use './' for user/organization sites (username.github.io)
export default defineConfig({
  plugins: [react()],
  base: '/web-pintor/',
})

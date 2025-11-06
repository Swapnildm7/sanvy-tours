import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
    server: {
    allowedHosts: [
      "localhost",
      "127.0.0.1",
      "307d8951d6b3.ngrok-free.app", // 👈 add your ngrok domain here
    ],
    host: true, // 👈 allow access from network (important for ngrok)
    port: 5173, // or whatever port you're using
  },
})

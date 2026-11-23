
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

export default defineConfig({
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()]
    })
  ],

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,

    allowedHosts: [
      '79.143.176.33',
      'localhost',
      '127.0.0.1'
    ],

    cors: false,

    fs: {
      strict: true,
      deny: [
        '.env',
        '.env.*',
        '*.{pem,key,crt}',
        '**/.git/**'
      ]
    }
  }
})

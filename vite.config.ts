import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import obfuscatorPlugin from 'vite-plugin-javascript-obfuscator'

export default defineConfig({
  plugins: [
    react(),
    obfuscatorPlugin({
      include: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
      apply: 'build', 
      options: {
        compact: true,
        controlFlowFlattening: true, 
        controlFlowFlatteningThreshold: 1, 
        deadCodeInjection: true, 
        deadCodeInjectionThreshold: 0.4, 
        identifierNamesGenerator: 'hexadecimal', 
        numbersToExpressions: true,
        simplify: true,
        stringArray: true, 
        stringArrayEncoding: ['rc4'], 
        stringArrayThreshold: 1,
        splitStrings: true,
        splitStringsChunkLength: 3, 
        selfDefending: true,
        debugProtection: true,
        ignoreRequireImports: true
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: false, 
    chunkSizeWarningLimit: 2000, 
  }
})

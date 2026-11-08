import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import CryptoJS from 'crypto-js';

const ACCESS_PASSWORD = "Xq7#mP9$kL2@nR5&";

function vaultPlugin() {
  return {
    name: 'vite-vault-plugin',
    enforce: 'post' as const,
    generateBundle(_, bundle) {
      for (const fileName in bundle) {
        const chunk = bundle[fileName];
        
        if (chunk.type === 'chunk' && fileName.endsWith('.js')) {
          const encryptedCode = CryptoJS.AES.encrypt(chunk.code, ACCESS_PASSWORD).toString();

          chunk.code = `
            const pwd = prompt("🔒 Secure Environment\\n\\nEnter password to access:");
            if (pwd) {
              try {
                const bytes = CryptoJS.AES.decrypt("${encryptedCode}", pwd);
                const decryptedCode = bytes.toString(CryptoJS.enc.Utf8);
                if (!decryptedCode) throw new Error("Authentication failed");
                
                const script = document.createElement('script');
                script.type = 'module';
                script.text = decryptedCode;
                document.body.appendChild(script);
              } catch (e) {
                document.body.innerHTML = "<h1 style='color:#ef4444; text-align:center; margin-top:20vh; font-family:sans-serif;'>ACCESS DENIED</h1>";
              }
            } else {
              document.body.innerHTML = "<h1 style='color:#6b7280; text-align:center; margin-top:20vh; font-family:sans-serif;'>ENVIRONMENT LOCKED</h1>";
            }
          `;
        }
      }
    },
    transformIndexHtml(html: string) {
      return html.replace(
        '<head>',
        '<head><script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js"></script>'
      );
    }
  };
}

export default defineConfig({
  plugins: [react(), vaultPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: () => 'app'
      }
    }
  }
});

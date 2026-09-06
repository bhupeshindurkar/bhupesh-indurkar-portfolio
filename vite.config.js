import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

function copyAssetsPlugin() {
  return {
    name: 'copy-assets-plugin',
    closeBundle() {
      const srcAssets = resolve(__dirname, 'assets');
      const destAssets = resolve(__dirname, 'dist/assets');

      if (fs.existsSync(srcAssets)) {
        if (!fs.existsSync(destAssets)) {
          fs.mkdirSync(destAssets, { recursive: true });
        }
        fs.cpSync(srcAssets, destAssets, { recursive: true, force: true });
        console.log('[Build] Copied assets (certificates, pdfs, images) to dist/assets');
      }
    }
  };
}

export default defineConfig({
  plugins: [copyAssetsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin.html')
      }
    }
  }
});


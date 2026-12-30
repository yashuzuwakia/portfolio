import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const folders = ['components', 'data', 'hooks', 'lib', 'sections', 'styles'];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      folders.map((name) => [name, fileURLToPath(new URL('./src/' + name, import.meta.url))])
    ),
  },
  server: { port: 3000 },
  build: { outDir: 'build', target: 'es2020' },
  test: { environment: 'jsdom', setupFiles: ['./src/setupTests.js'], include: ['src/**/*.test.{js,jsx}'] },
});

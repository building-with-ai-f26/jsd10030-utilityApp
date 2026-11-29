import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

export function catalogConfig() {
  return {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
    build: {
      rolldownOptions: {
        input: {
          tipping: fileURLToPath(new URL('../index.html', import.meta.url)),
          catalog: fileURLToPath(new URL('./index.html', import.meta.url)),
        },
      },
    },
  };
}

import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    base: '/password-generator/',

    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                history: resolve(__dirname, 'history.html')
            }
        }
    }
});

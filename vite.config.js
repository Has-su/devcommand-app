import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    // Replace 'devcommand' with your actual repository name
    base: process.env.NODE_ENV === 'production' ? '/devcommand-app/' : '/',
    build: {
        outDir: 'dist',
        sourcemap: false,
        minify: 'terser',
    }
});

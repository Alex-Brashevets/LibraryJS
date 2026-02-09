    import { defineConfig } from 'vite';
    import { resolve } from 'path';

    export default defineConfig({
    root: 'src',
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        rollupOptions: {
        input: {
            main: resolve(__dirname, 'src/index.html')
        },
        output: {
            entryFileNames: 'app.js',
            chunkFileNames: 'app.js',
            assetFileNames: (assetInfo) => {
            if (assetInfo.name.endsWith('.css')) {
                return 'app.css';
            }
            return 'assets/[name].[ext]';
            }
        }
        },
        cssCodeSplit: false,
        minify: 'terser',
        terserOptions: {
        compress: {
            drop_console: true
        }
        }
    },
    server: {
        port: 3000,
        open: true
    }
    });
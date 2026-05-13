import path from "path"
import { fileURLToPath } from "url"
import { defineConfig, loadEnv } from "vite"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import sourceLocationPlugin from './vite-plugin-source-location.ts'
import propAdjustmentPlugin from './vite-prop-adjustment-plugin.ts'
import svgr from 'vite-plugin-svgr'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      propAdjustmentPlugin(),
      sourceLocationPlugin(),
      svgr({
        svgrOptions: {
          typescript: false,
        },
      }),
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    base: './',
    build: {
      minify: false,
      cssMinify: false,
      sourcemap: false,
      target: 'esnext',
      rollupOptions: {
        treeshake: false,
        output: {
          manualChunks: undefined,
          inlineDynamicImports: true,
        },
      },
      reportCompressedSize: false,
      chunkSizeWarningLimit: 10000,
      assetsDir: env.VITE_ASSETS_DIR ?? '',
    },
    esbuild: {
      target: 'esnext',
      minify: false,
    },
    optimizeDeps: {
      force: true,
      include: ['react', 'react-dom'],
    },
  }
})

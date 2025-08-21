import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src'],
      tsconfigPath: './tsconfig.app.json',
      insertTypesEntry: true,
      // Generate per-module .d.ts files to match preserveModules output
      rollupTypes: false,
    }),
  ],
  css: {
    modules: {
      // Minify/scoped names in production for smaller bundles; readable in dev
      generateScopedName:
        process.env.NODE_ENV === 'production'
          ? '[hash:base64:5]'
          : '[name]__[local]__[hash:base64:5]',
    },
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'DungBhumiUI',
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        exports: 'named',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'styles/[name][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
        entryFileNames: (chunkInfo) => {
          // Keep root index name stable; others follow folder structure
          if (chunkInfo.name === 'index') return '[name].js'
          return '[name].js'
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
})

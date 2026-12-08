import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig(({ command }) => ({
  root: resolve(__dirname, 'src/demo'),
  ...(command === 'serve' ? {
    resolve: {
      alias: [{ find: 'load-bmfont', replacement: resolve(__dirname, 'src/demo/load-bmfont.ts') }],
    },
  } : {}),
  plugins: [dts({ root: resolve(__dirname), insertTypesEntry: true, rollupTypes: true, tsconfigPath: resolve(__dirname, 'tsconfig.build.json'), entryRoot: resolve(__dirname, 'src/lib'), outDir: resolve(__dirname, 'dist') })],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/lib/index.ts'),
      name: 'ThreeTypeMaterials',
      fileName: (format) => format === 'cjs' ? 'index.cjs' : 'index.es.js',
      formats: ['es', 'cjs'],
    },
    rollupOptions: { external: ['three', 'load-bmfont', 'three-bmfont-text', 'three-bmfont-text/shaders/msdf.js'] },
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    sourcemap: true,
  },
}));

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { loadEnv } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current directory.
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    // Set root to the project directory
    root: __dirname,
    
    // Where the built files will be output
    build: {
      outDir: path.resolve(__dirname, 'dist/client'),
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html')
        }
      }
    },
    
    // Development server configuration
    server: {
      host: "localhost",
      port: 3000,
      strictPort: true,
      // Proxy API requests to the Express server
      proxy: {
        '/api': {
          target: 'http://localhost:4000',
          changeOrigin: true,
          secure: false,
        }
      }
    },
    
    // Plugins
    plugins: [
      react(),
      mode === 'development' && componentTagger(),
    ].filter(Boolean),
    
    // Resolve configuration
    resolve: {
      alias: [
        {
          find: '@',
          replacement: path.resolve(__dirname, 'src')
        },
        {
          find: '@components',
          replacement: path.resolve(__dirname, 'src/components')
        },
        {
          find: '@pages',
          replacement: path.resolve(__dirname, 'src/pages')
        },
        {
          find: '@lib',
          replacement: path.resolve(__dirname, 'src/lib')
        },
        {
          find: '@hooks',
          replacement: path.resolve(__dirname, 'src/hooks')
        },
        {
          find: '@contexts',
          replacement: path.resolve(__dirname, 'src/contexts')
        },
        {
          find: '@assets',
          replacement: path.resolve(__dirname, 'src/assets')
        }
      ],
      // Handle .lottie files as assets
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.lottie']
    },
    
    // Asset handling configuration
    assetsInclude: ['**/*.lottie'],
    
    // Environment variables that should be exposed to the client
    define: {
      'process.env.NODE_ENV': JSON.stringify(mode),
      'process.env.VITE_API_URL': JSON.stringify(env.VITE_API_URL || '/api')
    }
  };
});

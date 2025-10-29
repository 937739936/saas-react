import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const config = loadEnv(mode, './');
  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 8888, // 修改为你想要的端口号
      proxy: {
        '/api': {
          target: config.VITE_API_URL,
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, '/dg-user-api/api'),
        },
        '/httpImage': {
          target: config.VITE_API_URL,
          changeOrigin: true,
          rewrite: path => path.replace(/^\/httpImage/, '/'),
        },
      },
    },
  };
});

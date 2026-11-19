import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
export default defineConfig({
  base:'./',
  plugins:[react()],
  server:{proxy:{'/api':'http://localhost:4000'}}
}); // proxy is only used once USE_MOCK=false

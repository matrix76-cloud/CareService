import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// CareService — 정찰제 병원동행 매칭
export default defineConfig({
  plugins: [react()],
  server: { port: 5180, host: true },
});

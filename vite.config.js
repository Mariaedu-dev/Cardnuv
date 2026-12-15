import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cardnuvPwa } from './scripts/pwa.js';
export default defineConfig({ plugins: [react(), cardnuvPwa()], base: './' });

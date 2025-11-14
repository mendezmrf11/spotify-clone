import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import svelte from '@astrojs/svelte';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  output: 'server',

  transitions: {
    name: 'default', // opcional, activa View Transitions globalmente
  },

  integrations: [svelte(), react()],
});
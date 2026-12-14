/* this is the vite config file, it is used to configure the development server and build process */
/* do not change this file, unless you know what you are doing!!!!! */

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})

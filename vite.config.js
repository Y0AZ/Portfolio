import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    vue(),
    ui({
      dts: false,
      autoImport: false,
      router: false,
      colorMode: false,
      // Embarque les icônes utilisées au lieu de les demander à api.iconify.design.
      icon: { clientBundle: { scan: { globInclude: ['src/**/*.{vue,js}'] } } },
      ui: {
        card: {
          slots: {
            root: 'rounded-xl',
            header: 'px-5 pt-6 pb-0 sm:px-8 sm:pt-8',
            body: 'px-5 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-8'
          },
          variants: { variant: { outline: { root: 'divide-y-0 ring-0' } } }
        }
      }
    })
  ]
})

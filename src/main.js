import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { restoreSession } from './composables/useAdminAuth.js'
import './styles/tokens.css'

async function bootApp() {
  const app = createApp(App)

  const pinia = createPinia()
  app.use(pinia)
  app.use(router)
  app.use(MotionPlugin)

  await restoreSession()

  app.mount('#app')
}

bootApp()

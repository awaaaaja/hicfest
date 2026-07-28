import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth.js'
import { usePageView } from '../composables/usePageView.js'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/daftar',
    name: 'Register',
    component: () => import('../views/Register.vue'),
  },
  {
    path: '/status',
    name: 'Status',
    component: () => import('../views/Status.vue'),
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('../views/admin/Login.vue'),
    meta: { hideNavbar: true, hideFooter: true },
  },
  {
    path: '/admin',
    redirect: '/admin/dashboard',
  },
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: () => import('../views/admin/Dashboard.vue'),
    meta: { requiresAdmin: true, hideNavbar: true, hideFooter: true },
  },
  {
    path: '/admin/registrants',
    name: 'AdminRegistrants',
    component: () => import('../views/admin/Registrants.vue'),
    meta: { requiresAdmin: true, hideNavbar: true, hideFooter: true },
  },
  {
    path: '/admin/traffic',
    name: 'AdminTraffic',
    component: () => import('../views/admin/Traffic.vue'),
    meta: { requiresAdmin: true, hideNavbar: true, hideFooter: true },
  },
  {
    path: '/admin/media',
    name: 'AdminMedia',
    component: () => import('../views/admin/Media.vue'),
    meta: { requiresAdmin: true, hideNavbar: true, hideFooter: true },
  },
  {
    path: '/admin/settings/fees',
    name: 'AdminSettingsFees',
    component: () => import('../views/admin/SettingsFees.vue'),
    meta: { requiresAdmin: true, hideNavbar: true, hideFooter: true },
  },
  {
    path: '/admin/settings/general',
    name: 'AdminSettingsGeneral',
    component: () => import('../views/admin/SettingsGeneral.vue'),
    meta: { requiresAdmin: true, hideNavbar: true, hideFooter: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 }
    }
    return { top: 0 }
  },
})

function waitForAuth() {
  const store = useAuthStore()
  return new Promise(resolve => {
    if (!store.loading) return resolve()
    let waited = 0
    const check = () => {
      if (!store.loading) return resolve()
      waited += 50
      if (waited > 10000) return resolve()
      setTimeout(check, 50)
    }
    check()
  })
}

router.beforeEach(async (to) => {
  if (to.meta.requiresAdmin) {
    const store = useAuthStore()
    await waitForAuth()
    if (!store.isAdmin) {
      return { name: 'AdminLogin', query: { redirect: to.fullPath } }
    }
  }

  if (to.name === 'AdminLogin') {
    const store = useAuthStore()
    await waitForAuth()
    if (store.isAdmin) {
      return to.query.redirect || '/admin/dashboard'
    }
  }
})

router.afterEach((to) => {
  const { record } = usePageView()
  record(to.path)
})

export default router

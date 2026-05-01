import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    redirect: '/eventos',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
    meta: { guest: true },
  },
  {
    path: '/eventos',
    name: 'Eventos',
    component: () => import('../views/EventsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/eventos/cadastro',
    name: 'EventosCadastro',
    component: () => import('../views/EventCreateView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/eventos/:id/editar',
    name: 'EventosEditar',
    component: () => import('../views/EventCreateView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'Login' }
  }
  if (to.meta.guest && auth.isAuthenticated) {
    return { name: 'Eventos' }
  }
})

export default router

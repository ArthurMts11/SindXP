import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/api'

// Lê de localStorage (lembrar) ou sessionStorage (sessão apenas)
function readStorage(key) {
  return localStorage.getItem(key) || sessionStorage.getItem(key)
}

function clearStorage(key) {
  localStorage.removeItem(key)
  sessionStorage.removeItem(key)
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(readStorage('auth_token'))
  const user  = ref(JSON.parse(readStorage('auth_user') || 'null'))

  const isAuthenticated = computed(() => !!token.value)

  async function login(email, password, remember = false) {
    const { data } = await authService.login({ email, password })
    token.value = data.token || data.access_token
    user.value  = data.user  || null

    const storage = remember ? localStorage : sessionStorage
    storage.setItem('auth_token', token.value)
    storage.setItem('auth_user', JSON.stringify(user.value))
  }

  async function logout() {
    try { await authService.logout() } catch {}
    token.value = null
    user.value  = null
    clearStorage('auth_token')
    clearStorage('auth_user')
  }

  return { token, user, isAuthenticated, login, logout }
})

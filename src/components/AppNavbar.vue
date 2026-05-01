<template>
  <header class="bg-[#0d0d1c] border-b border-[#1e1e3a] sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">

        <!-- Logo -->
        <RouterLink to="/eventos" class="flex-shrink-0">
          <img src="/logomarca.png" alt="SindXP" class="h-8 w-auto" />
        </RouterLink>

        <!-- Nav links (desktop) -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            to="/eventos"
            class="nav-link"
            :class="{ 'nav-link-active': $route.name === 'Eventos' }"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            Eventos
          </RouterLink>
        </nav>

        <!-- Right: user + logout -->
        <div class="flex items-center gap-3">
          <div class="hidden sm:flex items-center gap-2 text-sm text-gray-400">
            <div class="w-8 h-8 rounded-full bg-[#1e1e3a] flex items-center justify-center">
              <svg class="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <span v-if="auth.user?.name" class="text-gray-300 max-w-[140px] truncate">
              {{ auth.user.name }}
            </span>
          </div>

          <button
            @click="handleLogout"
            :disabled="loggingOut"
            class="flex items-center gap-2 text-gray-400 hover:text-[#CCFF00] text-sm font-medium transition-colors px-3 py-2 rounded-lg hover:bg-[#1e1e2e] disabled:opacity-50"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            <span class="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth      = useAuthStore()
const router    = useRouter()
const loggingOut = ref(false)

async function handleLogout() {
  loggingOut.value = true
  try {
    await auth.logout()
    router.push({ name: 'Login' })
  } finally {
    loggingOut.value = false
  }
}
</script>

<style scoped>
.nav-link {
  @apply flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-[#1e1e2e] transition-all;
}
.nav-link-active {
  @apply text-[#CCFF00] bg-[#1e1e2e];
}
</style>

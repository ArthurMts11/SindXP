<template>
  <div class="flex min-h-screen bg-black overflow-x-hidden">
    <AppSidebar ref="sidebar" />

    <div class="flex-1 flex flex-col min-w-0">
      <AppTopBar title="Eventos" :initials="userInitials" :name="auth.user?.name || 'Usuário'" @toggle-sidebar="sidebar.isOpen = true">
        <template #actions>
          <RouterLink to="/eventos/cadastro"
            class="flex items-center gap-2 bg-[#EFFF00] hover:bg-[#d4e600] active:bg-[#bcd100] text-black font-bold text-sm px-4 py-2.5 rounded-full transition-all whitespace-nowrap">
            <span class="hidden sm:inline">Adicionar evento</span>
            <span class="sm:hidden">Novo</span>
            <span class="w-5 h-5 rounded-full bg-[#2d1b69] flex items-center justify-center flex-shrink-0">
              <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"/>
              </svg>
            </span>
          </RouterLink>
        </template>
        <template #extra>
          <button @click="handleLogout" :disabled="loggingOut" title="Sair"
            class="text-gray-600 hover:text-[#EFFF00] transition-colors p-1.5 rounded-lg hover:bg-white/5">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
          </button>
        </template>
      </AppTopBar>

      <main class="flex-1 px-4 sm:px-6 lg:px-8 py-6">

        <div v-if="loading" class="flex items-center justify-center py-24">
          <div class="w-8 h-8 border-2 border-[#EFFF00] border-t-transparent rounded-full animate-spin"></div>
        </div>

        <div v-else-if="loadError" class="flex flex-col items-center justify-center py-24 gap-3">
          <p class="text-gray-400">{{ loadError }}</p>
          <button @click="fetchEvents" class="text-[#EFFF00] text-sm hover:underline underline-offset-2">Tentar novamente</button>
        </div>

        <div v-else-if="events.length === 0" class="flex flex-col items-center justify-center py-24 gap-4">
          <div class="w-16 h-16 rounded-2xl bg-[#2d1b69]/30 flex items-center justify-center">
            <svg class="w-8 h-8 text-[#2d1b69]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke-width="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke-width="2" stroke-linecap="round"/>
              <line x1="8"  y1="2" x2="8"  y2="6" stroke-width="2" stroke-linecap="round"/>
              <line x1="3"  y1="10" x2="21" y2="10" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="text-center">
            <p class="text-white font-medium">Nenhum evento cadastrado</p>
            <p class="text-gray-500 text-sm mt-1">Comece criando o primeiro evento.</p>
          </div>
          <RouterLink to="/eventos/cadastro"
            class="bg-[#EFFF00] hover:bg-[#d4e600] text-black font-semibold text-sm px-5 py-2.5 rounded-full transition-colors">
            Criar evento
          </RouterLink>
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <EventCard v-for="event in events" :key="event.id" :event="event" @edit="goEdit" @delete="confirmDelete" />
        </div>
      </main>
    </div>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="deleteTarget" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" @click.self="deleteTarget = null">
          <div class="bg-[#141420] border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div class="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
              </svg>
            </div>
            <h3 class="text-white font-semibold text-center mb-1">Excluir evento?</h3>
            <p class="text-gray-500 text-sm text-center mb-5">
              "<span class="text-gray-300">{{ deleteTarget.name }}</span>" será removido permanentemente.
            </p>
            <p v-if="deleteError" class="text-red-400 text-xs text-center mb-3">{{ deleteError }}</p>
            <div class="flex gap-2">
              <button @click="deleteTarget = null; deleteError = ''"
                class="flex-1 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 text-sm transition-colors">
                Cancelar
              </button>
              <button @click="doDelete" :disabled="deleting"
                class="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors disabled:opacity-50">
                <span v-if="deleting" class="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span v-else>Excluir</span>
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { eventsService } from '../services/api'
import AppSidebar from '../components/AppSidebar.vue'
import AppTopBar  from '../components/AppTopBar.vue'
import EventCard  from '../components/EventCard.vue'

const router  = useRouter()
const auth    = useAuthStore()
const sidebar = ref(null)

const events       = ref([])
const loading      = ref(true)
const loadError    = ref('')
const deleteTarget = ref(null)
const deleteError  = ref('')
const deleting     = ref(false)
const loggingOut   = ref(false)

const userInitials = computed(() => {
  const name = auth.user?.name || ''
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase() || 'U'
})

async function fetchEvents() {
  loading.value   = true
  loadError.value = ''
  try {
    const { data } = await eventsService.list()
    events.value = Array.isArray(data) ? data : (data.data || [])
  } catch (err) {
    loadError.value = err.response?.data?.message || 'Não foi possível carregar os eventos.'
  } finally {
    loading.value = false
  }
}

function goEdit(id)       { router.push(`/eventos/${id}/editar`) }
function confirmDelete(e) { deleteTarget.value = e; deleteError.value = '' }

async function doDelete() {
  deleting.value = true
  deleteError.value = ''
  try {
    await eventsService.remove(deleteTarget.value.id)
    events.value = events.value.filter(e => e.id !== deleteTarget.value.id)
    deleteTarget.value = null
  } catch (err) {
    deleteError.value = err.response?.data?.message || 'Não foi possível excluir o evento.'
  } finally {
    deleting.value = false
  }
}

async function handleLogout() {
  loggingOut.value = true
  try { await auth.logout(); router.push({ name: 'Login' }) }
  finally { loggingOut.value = false }
}

onMounted(fetchEvents)
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.15s, transform 0.15s; }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.97); }
</style>

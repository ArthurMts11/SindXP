<template>
  <div class="min-h-screen bg-black flex overflow-x-hidden">
    <AppSidebar ref="sidebar" />

    <div class="flex-1 flex flex-col min-w-0">
      <AppTopBar title="Eventos" :initials="userInitials" :name="auth.user?.name || 'Usuário'" @toggle-sidebar="sidebar.isOpen = true" />

      <main class="flex-1 px-4 sm:px-6 lg:px-8 py-6">

        <div v-if="loadingEvent" class="flex items-center justify-center py-24">
          <div class="w-8 h-8 border-2 border-[#EFFF00] border-t-transparent rounded-full animate-spin"></div>
        </div>

        <form v-else @submit.prevent="handleSubmit" novalidate>
          <div class="flex flex-col lg:flex-row gap-5 lg:gap-8">

            <div class="w-full lg:flex-1 flex flex-col gap-5">
              <div>
                <label class="block text-gray-300 text-sm font-medium mb-1.5">Nome do evento:</label>
                <input v-model="form.name" type="text" placeholder="Ex: Sind Experience 2026"
                  class="input-dark" :class="{ 'border-red-500/60': errors.name }" />
                <p v-if="errors.name" class="text-red-400 text-xs mt-1.5">{{ errors.name }}</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-gray-300 text-sm font-medium mb-1.5">Início das inscrições:</label>
                  <input v-model="form.registration_start_at" type="datetime-local"
                    class="input-dark" :class="{ 'border-red-500/60': errors.registration_start_at }" />
                  <p v-if="errors.registration_start_at" class="text-red-400 text-xs mt-1.5">{{ errors.registration_start_at }}</p>
                </div>
                <div>
                  <label class="block text-gray-300 text-sm font-medium mb-1.5">Fim das inscrições:</label>
                  <input v-model="form.registration_end_at" type="datetime-local"
                    class="input-dark" :class="{ 'border-red-500/60': errors.registration_end_at }" />
                  <p v-if="errors.registration_end_at" class="text-red-400 text-xs mt-1.5">{{ errors.registration_end_at }}</p>
                </div>
              </div>

              <div>
                <label class="block text-gray-300 text-sm font-medium mb-1.5">Data do evento:</label>
                <input v-model="form.event_date" type="date"
                  class="input-dark" :class="{ 'border-red-500/60': errors.event_dates }" />
                <p v-if="errors.event_dates" class="text-red-400 text-xs mt-1.5">{{ errors.event_dates }}</p>
              </div>
            </div>

            <div class="w-full lg:flex-1 flex flex-col gap-5">
              <div class="flex-1">
                <label class="block text-gray-300 text-sm font-medium mb-1.5">Descrição:</label>
                <textarea v-model="form.description" rows="8" placeholder="Descreva o evento..."
                  class="input-dark resize-none"></textarea>
              </div>

              <Transition name="slide">
                <div v-if="errorMessage" class="px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <p class="text-red-400 text-sm">{{ errorMessage }}</p>
                </div>
              </Transition>

              <Transition name="slide">
                <div v-if="successMessage" class="px-4 py-3 bg-[#EFFF00]/10 border border-[#EFFF00]/20 rounded-xl">
                  <p class="text-[#EFFF00] text-sm font-medium">{{ successMessage }}</p>
                </div>
              </Transition>

              <button type="submit" :disabled="submitting"
                class="w-full bg-[#EFFF00] hover:bg-[#d4e600] active:bg-[#bcd100] text-black font-bold py-4 rounded-full transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                <span v-if="submitting" class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
                <span v-else>{{ isEditing ? 'Salvar alterações' : 'Cadastrar evento' }}</span>
              </button>
            </div>

          </div>
        </form>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import AppSidebar from '../components/AppSidebar.vue'
import AppTopBar  from '../components/AppTopBar.vue'
import { eventsService } from '../services/api'

const router  = useRouter()
const route   = useRoute()
const auth    = useAuthStore()
const sidebar = ref(null)

const eventId   = computed(() => route.params.id)
const isEditing = computed(() => !!eventId.value)

const userInitials = computed(() => {
  const name = auth.user?.name || ''
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase() || 'U'
})

const form = reactive({ name: '', description: '', registration_start_at: '', registration_end_at: '', event_date: '' })
const errors = reactive({ name: '', registration_start_at: '', registration_end_at: '', event_dates: '' })
const errorMessage   = ref('')
const successMessage = ref('')
const submitting     = ref(false)
const loadingEvent   = ref(false)

function toApiDatetime(str) {
  if (!str) return null
  return str.replace('T', ' ') + (str.length === 16 ? ':00' : '')
}

function toDatetimeLocal(str) {
  if (!str) return ''
  return str.replace(' ', 'T').slice(0, 16)
}

function validate() {
  Object.keys(errors).forEach(k => errors[k] = '')
  let ok = true
  if (!form.name.trim())             { errors.name = 'Informe o nome do evento.'; ok = false }
  if (!form.registration_start_at)   { errors.registration_start_at = 'Informe a data de início.'; ok = false }
  if (!form.registration_end_at)     { errors.registration_end_at = 'Informe a data de fim.'; ok = false }
  if (!form.event_date)              { errors.event_dates = 'Informe a data do evento.'; ok = false }
  return ok
}

async function handleSubmit() {
  errorMessage.value = successMessage.value = ''
  if (!validate()) return

  submitting.value = true
  try {
    const payload = {
      name:                  form.name.trim(),
      description:           form.description.trim() || null,
      registration_start_at: toApiDatetime(form.registration_start_at),
      registration_end_at:   toApiDatetime(form.registration_end_at),
      event_dates:           [form.event_date],
    }
    if (isEditing.value) {
      await eventsService.update(eventId.value, payload)
      successMessage.value = 'Evento atualizado!'
    } else {
      await eventsService.create(payload)
      successMessage.value = 'Evento cadastrado!'
    }
    setTimeout(() => router.push({ name: 'Eventos' }), 1000)
  } catch (err) {
    const data = err.response?.data
    if (data?.errors) Object.entries(data.errors).forEach(([k, v]) => { if (k in errors) errors[k] = Array.isArray(v) ? v[0] : v })
    errorMessage.value = data?.message || 'Ocorreu um erro. Tente novamente.'
  } finally {
    submitting.value = false
  }
}

async function loadEvent() {
  loadingEvent.value = true
  try {
    const { data } = await eventsService.get(eventId.value)
    const e = data.data || data
    form.name                  = e.name                  || ''
    form.description           = e.description           || ''
    form.registration_start_at = toDatetimeLocal(e.registration_start_at)
    form.registration_end_at   = toDatetimeLocal(e.registration_end_at)
    form.event_date            = e.dates?.[0]?.date?.slice(0, 10) || ''
  } catch {
    errorMessage.value = 'Não foi possível carregar o evento.'
  } finally {
    loadingEvent.value = false
  }
}

onMounted(() => { if (isEditing.value) loadEvent() })
</script>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: all 0.2s; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-4px); }
</style>

<template>
  <div class="relative min-h-screen flex overflow-hidden bg-black">

    <div class="absolute inset-0 z-0">
      <img :src="bgImage" alt="" class="absolute inset-0 w-full h-full object-cover object-center" loading="eager" @error="onBgError" />
    </div>

    <div class="relative z-10 flex flex-col justify-center px-5 sm:px-10 lg:px-16 w-full lg:max-w-[560px] py-10">

      <div class="mb-8">
        <img src="/logomarca.png" alt="SindXP" class="h-16 sm:h-20 w-auto" />
      </div>

      <h1 class="text-white text-2xl sm:text-3xl font-bold leading-snug mb-8">
        Acesse o sistema do maior evento de
        <span class="text-[#EFFF00]">networking condominial</span>
        do Brasil.
      </h1>

      <div class="bg-[#0d0d1c] border border-[#3a3a6a] w-full overflow-hidden" style="border-radius: 24px; padding: 28px 28px 0;">
        <form @submit.prevent="handleLogin" novalidate>

          <div class="mb-4">
            <label class="block text-gray-300 text-sm font-medium mb-1.5">Email:</label>
            <input v-model="form.email" type="email" autocomplete="email"
              placeholder="seu@email.com"
              class="input-dark" :class="{ 'border-red-500/60': errors.email }" />
            <p v-if="errors.email" class="text-red-400 text-xs mt-1.5">{{ errors.email }}</p>
          </div>

          <div class="mb-4">
            <label class="block text-gray-300 text-sm font-medium mb-1.5">Senha:</label>
            <div class="relative">
              <input v-model="form.password" :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password" placeholder="••••••••"
                class="input-dark pr-11" :class="{ 'border-red-500/60': errors.password }" />
              <button type="button" @click="showPassword = !showPassword" tabindex="-1"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                <svg v-if="!showPassword" class="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg v-else class="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
            <p v-if="errors.password" class="text-red-400 text-xs mt-1.5">{{ errors.password }}</p>
          </div>

          <div class="flex items-center mb-5">
            <input id="remember" v-model="form.remember" type="checkbox"
              class="w-4 h-4 rounded border-gray-600 bg-[#1a1a2a] accent-[#EFFF00] cursor-pointer" />
            <label for="remember" class="ml-2 text-gray-400 text-sm cursor-pointer select-none">Lembrar de mim</label>
          </div>

          <div v-if="errorMessage" class="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl">
            <p class="text-red-400 text-sm">{{ errorMessage }}</p>
          </div>

          <div class="flex items-center justify-between mb-5 text-sm">
            <a href="#" class="text-[#EFFF00] hover:text-white transition-colors underline underline-offset-2">Esqueceu sua senha?</a>
          </div>

          <div style="margin: 0 -28px;">
            <button type="submit" :disabled="loading"
              class="w-full bg-[#EFFF00] hover:bg-[#d4e600] active:bg-[#bcd100] text-black font-bold py-4 flex items-center justify-center gap-2 disabled:opacity-50 transition-all duration-150"
              style="border-radius: 0 0 24px 24px;">
              <span v-if="loading" class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
              <span v-else>Entrar</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth   = useAuthStore()

const bgImage = ref('/fundo.png')
function onBgError() { bgImage.value = '/fotoFundo.jpg' }

const form = reactive({ email: '', password: '', remember: false })
const errors = reactive({ email: '', password: '' })
const errorMessage = ref('')
const loading      = ref(false)
const showPassword = ref(false)

function validate() {
  errors.email    = ''
  errors.password = ''
  let ok = true
  if (!form.email) { errors.email = 'Informe seu e-mail.'; ok = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = 'E-mail inválido.'; ok = false }
  if (!form.password) { errors.password = 'Informe sua senha.'; ok = false }
  return ok
}

async function handleLogin() {
  errorMessage.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.login(form.email, form.password, form.remember)
    router.push({ name: 'Eventos' })
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'E-mail ou senha incorretos.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <!-- Mobile overlay -->
  <Transition name="fade">
    <div
      v-if="mobileOpen"
      class="fixed inset-0 bg-black/60 z-30 lg:hidden"
      @click="mobileOpen = false"
    />
  </Transition>

  <!-- Sidebar -->
  <aside
    class="fixed lg:relative inset-y-0 left-0 flex flex-col min-h-screen bg-[#141420] flex-shrink-0 z-40 border-r-2 border-[#3b1f7a] transition-all duration-300"
    :class="[
      mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      collapsed ? 'w-[68px] overflow-hidden' : 'w-[260px] overflow-visible'
    ]"
  >
    <!-- Logo + collapse btn -->
    <div class="flex items-center justify-between px-4 py-4 border-b border-white/5 min-h-[68px] overflow-hidden">
      <RouterLink v-if="!collapsed" to="/eventos" @click="mobileOpen = false" class="flex-shrink-0">
        <img src="/logomarca.png" alt="SindXP" class="h-10 w-auto" />
      </RouterLink>
      <div v-else class="w-8 h-8 rounded-full bg-[#2d1b69] flex items-center justify-center flex-shrink-0 mx-auto">
        <svg class="w-4 h-4 text-[#EFFF00]" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10"/>
        </svg>
      </div>

      <!-- Collapse toggle button (desktop) -->
      <button
        v-if="!collapsed"
        @click="collapsed = true"
        class="hidden lg:flex w-7 h-7 rounded-full bg-[#EFFF00] items-center justify-center flex-shrink-0 hover:bg-[#d4e600] transition-colors"
        title="Minimizar"
      >
        <svg class="w-3.5 h-3.5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>

      <!-- Expand button (desktop, collapsed state) -->
      <button
        v-if="collapsed"
        @click="collapsed = false"
        class="hidden lg:flex w-7 h-7 rounded-full bg-[#EFFF00] items-center justify-center mx-auto hover:bg-[#d4e600] transition-colors"
        title="Expandir"
      >
        <svg class="w-3.5 h-3.5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
        </svg>
      </button>

      <!-- Mobile close -->
      <button v-if="!collapsed" @click="mobileOpen = false" class="lg:hidden text-gray-400 hover:text-white p-1">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Nav -->
    <nav class="flex-1 py-4 space-y-1 overflow-visible">
      <SidebarItem to="/dashboard"      icon="dashboard" label="Dashboard"      :collapsed="collapsed" @click="mobileOpen = false" />
      <SidebarItem to="/eventos"        icon="events"    label="Eventos"        :collapsed="collapsed" :active="$route.name === 'Eventos' || $route.name === 'EventosCadastro' || $route.name === 'EventosEditar'" @click="mobileOpen = false" />
      <SidebarItem to="/patrocinadores" icon="sponsors"  label="Patrocinadores" :collapsed="collapsed" @click="mobileOpen = false" />
      <SidebarItem to="/inscricoes"     icon="list"      label="Inscrições"     :collapsed="collapsed" @click="mobileOpen = false" />
      <SidebarItem to="/usuarios"       icon="users"     label="Usuários"       :collapsed="collapsed" @click="mobileOpen = false" />
      <SidebarItem to="/minha-conta"    icon="account"   label="Minha conta"    :collapsed="collapsed" @click="mobileOpen = false" />
    </nav>

    <!-- Bottom brand -->
    <div v-if="!collapsed" class="px-4 py-3 border-t border-white/5">
      <p class="text-gray-600 text-xs">Produzido por marcasite</p>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import SidebarItem from './SidebarItem.vue'

const mobileOpen = ref(false)
const collapsed  = ref(false)

defineExpose({ isOpen: mobileOpen })
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

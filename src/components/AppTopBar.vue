<template>
  <header class="flex items-center justify-between px-4 sm:px-8 py-3 bg-black border-b border-white/5 sticky top-0 z-30">
    <div class="flex items-center gap-3">
      <!-- Hamburger (mobile) -->
      <button
        @click="$emit('toggle-sidebar')"
        class="lg:hidden text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>

      <div class="w-9 h-9 rounded-xl bg-[#2d1b69] flex items-center justify-center flex-shrink-0">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" stroke-width="2" stroke-linecap="round"/>
          <line x1="16" y1="2" x2="16" y2="6" stroke-width="2" stroke-linecap="round"/>
          <line x1="8"  y1="2" x2="8"  y2="6" stroke-width="2" stroke-linecap="round"/>
          <line x1="3"  y1="10" x2="21" y2="10" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
      <h1 class="text-white text-lg sm:text-2xl font-bold">{{ title }}</h1>
    </div>

    <div class="flex items-center gap-2 sm:gap-3">
      <slot name="actions" />

      <!-- User badge -->
      <div class="flex items-center gap-2 bg-[#2d1b69] rounded-full pl-1 pr-2 sm:pr-4 py-1">
        <div class="w-8 h-8 rounded-full bg-[#4a2fa0] flex items-center justify-center flex-shrink-0 relative">
          <span class="text-white font-bold text-xs">{{ initials }}</span>
          <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#EFFF00] flex items-center justify-center">
            <svg class="w-2 h-2 text-black" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
            </svg>
          </span>
        </div>
        <div class="leading-tight hidden sm:block">
          <p class="text-white text-xs font-semibold">{{ name }}</p>
          <p class="text-[#EFFF00] text-xs">Admin</p>
        </div>
      </div>

      <slot name="extra" />
    </div>
  </header>
</template>

<script setup>
defineProps({
  title:    { type: String, default: 'Eventos' },
  initials: { type: String, default: 'U' },
  name:     { type: String, default: 'Usuário' },
})
defineEmits(['toggle-sidebar'])
</script>

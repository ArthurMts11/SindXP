<template>
  <span :class="badge" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap">
    <span class="w-1.5 h-1.5 rounded-full" :class="dot"></span>
    {{ label }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, default: '' },
})

const map = {
  active:   { label: 'Ativo',      badge: 'bg-[#CCFF00]/10 text-[#CCFF00]',  dot: 'bg-[#CCFF00]' },
  inactive: { label: 'Inativo',    badge: 'bg-gray-700/50 text-gray-400',     dot: 'bg-gray-400' },
  draft:    { label: 'Rascunho',   badge: 'bg-yellow-900/30 text-yellow-400', dot: 'bg-yellow-400' },
}

const config  = computed(() => map[props.status] || { label: props.status || '—', badge: 'bg-gray-700/50 text-gray-400', dot: 'bg-gray-500' })
const label   = computed(() => config.value.label)
const badge   = computed(() => config.value.badge)
const dot     = computed(() => config.value.dot)
</script>

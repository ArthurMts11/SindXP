<template>
  <div class="rounded-3xl overflow-hidden flex flex-col bg-[#0d0d18] border border-white/[0.07]">

    <div class="bg-[#2d1b69] px-5 py-4 text-center">
      <p class="text-white/70 text-xs font-medium tracking-widest uppercase mb-1">{{ eventTitle }}</p>
      <p class="text-white font-black text-4xl leading-none">{{ eventYear }}</p>
    </div>

    <div class="flex-1 flex flex-col divide-y divide-white/[0.06]">
      <div class="px-5 py-3 text-center">
        <p class="text-white font-bold text-sm mb-1">Data das inscrições</p>
        <p class="text-[#EFFF00] text-sm">{{ formatDateRange(event.registration_start_at, event.registration_end_at) || '—' }}</p>
      </div>

      <div class="px-5 py-3 text-center">
        <p class="text-white font-bold text-sm mb-1">Data do evento</p>
        <p class="text-[#EFFF00] text-sm">{{ eventDatesFormatted || '—' }}</p>
      </div>

      <div class="px-5 py-3 text-center">
        <p class="text-white font-bold text-sm mb-1">Patrocinadores</p>
        <p class="text-[#EFFF00] font-black text-4xl leading-none">{{ formatNumber(event.sponsors_count ?? 0) }}</p>
      </div>

      <div class="px-5 py-3 text-center">
        <p class="text-white font-bold text-sm mb-1">Inscrições</p>
        <p class="text-[#EFFF00] font-black text-4xl leading-none">{{ formatNumber(event.registrations_count ?? 0) }}</p>
      </div>
    </div>

    <div class="flex items-center gap-2 px-4 py-3 bg-[#0d0d18]">
      <button @click="$emit('detail', event.id)"
        class="flex-1 flex items-center justify-center py-3 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] active:bg-[#1d4ed8] transition-colors"
        title="Ver detalhes">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>
      </button>

      <button @click="$emit('edit', event.id)"
        class="flex-1 flex items-center justify-center py-3 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] active:bg-[#15803d] transition-colors"
        title="Editar">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
        </svg>
      </button>

      <button @click="$emit('delete', event)"
        class="flex-1 flex items-center justify-center py-3 rounded-xl bg-[#ef4444] hover:bg-[#dc2626] active:bg-[#b91c1c] transition-colors"
        title="Excluir">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ event: { type: Object, required: true } })
defineEmits(['edit', 'delete', 'detail'])

const eventTitle = computed(() => (props.event.name || '').replace(/\s*\d{4}\s*$/, '').trim() || props.event.name)

const eventYear = computed(() => {
  const m = (props.event.name || '').match(/\d{4}/)
  if (m) return m[0]
  const d = props.event.dates?.[0]?.date
  return d ? new Date(d).getFullYear() : ''
})

const eventDatesFormatted = computed(() =>
  props.event.dates?.map(d => fmt(d.date)).filter(Boolean).join(' e ') || null
)

function fmt(str) {
  if (!str) return null
  const d = new Date(str)
  return isNaN(d) ? null : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

function formatDateRange(s, e) {
  const a = fmt(s), b = fmt(e)
  return a && b ? `${a} - ${b}` : a || b || null
}

function formatNumber(n) {
  return Number(n).toLocaleString('pt-BR')
}
</script>

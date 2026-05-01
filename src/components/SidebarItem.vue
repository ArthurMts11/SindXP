<template>
  <div class="relative" :class="active ? 'z-10' : ''">
    <RouterLink
      :to="to"
      :title="collapsed ? label : ''"
      class="flex items-center gap-3 py-3.5 text-sm font-semibold transition-all duration-200 group"
      :class="collapsed
        ? ['justify-center px-3 mx-2 rounded-xl', active ? 'bg-[#2d1b69] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5']
        : active
          ? 'pl-6 pr-10 bg-[#2d1b69] text-white rounded-r-full rounded-l-none -mr-5 shadow-2xl'
          : 'pl-6 pr-4 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl'"
    >
      <!-- Icon -->
      <span class="w-5 h-5 flex-shrink-0" :class="active ? 'text-white' : 'text-gray-500 group-hover:text-white'">
        <svg v-if="icon === 'dashboard'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
        </svg>
        <svg v-else-if="icon === 'events'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <svg v-else-if="icon === 'sponsors'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
        </svg>
        <svg v-else-if="icon === 'list'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
          <polyline points="14,2 14,8 20,8"/>
          <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
        <svg v-else-if="icon === 'users'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
        </svg>
        <svg v-else-if="icon === 'account'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </span>

      <!-- Label (hidden when collapsed) -->
      <span v-if="!collapsed" class="flex-1 truncate">{{ label }}</span>

      <!-- Active triangle (only when expanded) -->
      <span v-if="active && !collapsed" class="flex-shrink-0 ml-auto -mr-6">
        <svg class="w-3 h-3 text-white" viewBox="0 0 10 10" fill="currentColor">
          <polygon points="0,0 10,5 0,10"/>
        </svg>
      </span>
    </RouterLink>
  </div>
</template>

<script setup>
defineProps({
  to:        { type: String,  required: true },
  icon:      { type: String,  required: true },
  label:     { type: String,  required: true },
  active:    { type: Boolean, default: false },
  collapsed: { type: Boolean, default: false },
})
</script>

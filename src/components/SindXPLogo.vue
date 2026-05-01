<template>
  <div class="flex items-center gap-3">
    <!-- Icon -->
    <div class="relative flex-shrink-0">
      <svg :width="iconSize" :height="iconSize" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="26" cy="26" r="26" fill="#CCFF00"/>
        <!-- Building icon -->
        <rect x="14" y="18" width="24" height="18" rx="1" fill="#09090f"/>
        <rect x="18" y="22" width="4" height="4" rx="0.5" fill="#CCFF00"/>
        <rect x="24" y="22" width="4" height="4" rx="0.5" fill="#CCFF00"/>
        <rect x="30" y="22" width="4" height="4" rx="0.5" fill="#CCFF00"/>
        <rect x="18" y="29" width="4" height="4" rx="0.5" fill="#CCFF00"/>
        <rect x="24" y="29" width="4" height="4" rx="0.5" fill="#CCFF00"/>
        <rect x="30" y="29" width="4" height="4" rx="0.5" fill="#CCFF00"/>
        <!-- Wifi signal below -->
        <path d="M20 39 Q26 34 32 39" stroke="#CCFF00" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M17 42 Q26 35 35 42" stroke="#CCFF00" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <circle cx="26" cy="45" r="1.2" fill="#CCFF00"/>
      </svg>
    </div>

    <!-- Wordmark -->
    <div class="flex flex-col leading-none">
      <div class="flex items-baseline gap-0">
        <span :style="{ fontSize: textSize + 'px' }" class="font-black text-white tracking-tight">sind</span>
        <span :style="{ fontSize: textSize + 'px' }" class="font-black text-[#CCFF00] tracking-tight">xp</span>
      </div>
      <span :style="{ fontSize: (textSize * 0.38) + 'px' }" class="text-[#CCFF00] font-medium tracking-widest uppercase">
        sindexperience
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  iconSize: { type: Number, default: 52 },
  textSize: { type: Number, default: 40 },
})
</script>

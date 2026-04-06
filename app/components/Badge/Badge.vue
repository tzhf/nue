<script setup lang="ts">
defineProps<{
  disabled?: boolean
}>()
</script>

<template>
  <span
    :class="[
      'flex items-center gap-1 bg-surface text-sm px-3 py-1.5 rounded-md',
      { 'text-gray-400 grayscale opacity-70 ': disabled },
    ]"
    :disabled
  >
    <slot />
  </span>
</template>

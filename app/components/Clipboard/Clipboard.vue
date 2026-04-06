<script setup lang="ts">
import { useClipboard } from '@vueuse/core'
const { copy, copied, isSupported } = useClipboard()

const { source } = defineProps<{
  source: string
}>()

function handleCopy() {
  copy(source)
}
</script>

<template>
  <slot v-if="isSupported" :copy="handleCopy" :copied />
</template>

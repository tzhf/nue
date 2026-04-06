<template>
  <div
    ref="target"
    style="cursor: auto"
    data-scope="modal"
    data-part="content"
    :data-state
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'

const { dataState, close, closeOnClickOutside } = inject('modal') as {
  dataState: ComputedRef<'open' | 'closed'>
  close: () => void
  closeOnClickOutside: boolean
}

const target = ref<HTMLElement | null>(null)
onClickOutside(target, () => {
  if (closeOnClickOutside) close()
})
</script>

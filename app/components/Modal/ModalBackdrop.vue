<template>
  <div :style="computedStyle" data-scope="modal" data-part="backdrop" :data-state>
    <slot />
  </div>
</template>

<script setup lang="ts">
const { dataState, closeOnClickOutside } = inject('modal') as {
  dataState: ComputedRef<'open' | 'closed'>
  closeOnClickOutside: boolean
}

const computedStyle = computed(() => (closeOnClickOutside ? 'cursor: pointer' : ''))
</script>

<template>
  <button data-scope="accordion" data-part="item-trigger" :data-state @click="toggleItem">
    <slot />
  </button>
</template>

<script setup lang="ts">
const { dataState, toggleItem } = inject('accordion_item') as {
  dataState: ComputedRef<'open' | 'closed'>
  toggleItem: () => void
}
</script>

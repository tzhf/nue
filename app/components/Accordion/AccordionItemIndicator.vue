<template>
  <div data-scope="accordion" data-part="item-indicator" :data-state>
    <slot />
  </div>
</template>

<script setup lang="ts">
const { dataState } = inject('accordion_item') as {
  dataState: ComputedRef<'open' | 'closed'>
}
</script>

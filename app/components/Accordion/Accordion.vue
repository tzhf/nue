<template>
  <div data-scope="accordion">
    <slot />
  </div>
</template>

<script setup lang="ts">
const { multiple } = defineProps<{ multiple?: boolean }>()

// Registers each AccordionItem child and assigns its index dynamically
const itemCount = ref(0)
const registerItem = () => itemCount.value++

const openIndexes = ref<Set<number>>(new Set())
function toggle(index: number) {
  if (multiple) {
    if (openIndexes.value.has(index)) {
      openIndexes.value.delete(index)
    } else {
      openIndexes.value.add(index)
    }
  } else {
    openIndexes.value = openIndexes.value.has(index) ? new Set() : new Set([index])
  }
}

provide('accordion', {
  registerItem,
  openIndexes,
  toggle,
})
</script>

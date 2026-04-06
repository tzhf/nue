<template>
  <div data-scope="accordion" data-part="item" :data-state>
    <slot />
  </div>
</template>

<script setup lang="ts">
const { registerItem, openIndexes, toggle } = inject('accordion') as {
  registerItem: () => number
  openIndexes: Ref<Set<number>>
  toggle: (index: number) => void
}

const { defaultOpen } = defineProps<{ defaultOpen?: boolean }>()

const index = ref(0)
const isOpen = computed(() => openIndexes.value.has(index.value))
const dataState = computed(() => (isOpen.value ? 'open' : 'closed'))

onMounted(() => {
  // Automatically register this item in the parent (Accordion.vue) to get its index
  index.value = registerItem()

  if (defaultOpen) toggleItem()
})

function toggleItem() {
  toggle(index.value)
}

provide('accordion_item', { isOpen, dataState, toggleItem })
</script>

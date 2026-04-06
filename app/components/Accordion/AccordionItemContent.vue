<template>
  <Collapsible :is-open data-scope="accordion" data-part="item-content" :inner-attrs="$attrs">
    <slot />
  </Collapsible>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const { isOpen } = inject('accordion_item') as {
  isOpen: boolean
}
</script>

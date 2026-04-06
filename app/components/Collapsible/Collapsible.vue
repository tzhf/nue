<template>
  <div
    v-if="shouldRender"
    ref="target"
    :style="computedStyle"
    :data-scope
    :data-part
    :data-state
  >
    <div v-bind="innerAttrs || $attrs">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  isOpen: boolean
  dataScope?: string
  dataPart?: string
  innerAttrs?: HTMLAttributes
}>()

const target = ref<HTMLElement | null>(null)
const { shouldRender } = useAnimatedVisibility(
  target,
  toRef(() => props.isOpen)
)

const dataScope = computed(() => props.dataScope ?? 'collapsible')
const dataPart = computed(() => props.dataPart ?? undefined)
const dataState = computed(() => (props.isOpen ? 'open' : 'closed'))

const computedStyle = computed(() => ({
  '--height': target.value ? target.value.scrollHeight + 'px' : '0px',
  overflow: 'hidden'
}))
</script>

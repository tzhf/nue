<template>
  <div
    v-if="shouldRender"
    ref="target"
    data-scope="modal"
    data-part="root"
    :data-state
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { onKeyStroke } from "@vueuse/core";

const { isOpen, closeOnClickOutside, closeOnEscape } = defineProps<{
  isOpen: boolean;
  closeOnClickOutside?: boolean;
  closeOnEscape?: boolean;
}>();

const emit = defineEmits<{ (e: "update:isOpen", value: boolean): void }>();

const target = ref<HTMLElement | null>(null);
const { shouldRender } = useAnimatedVisibility(
  target,
  toRef(() => isOpen),
  { children: true },
);

const dataState = computed(() => (isOpen ? "open" : "closed"));

onKeyStroke("Escape", () => {
  if (closeOnEscape) close();
});

function close() {
  if (isOpen) emit("update:isOpen", false);
}

provide("modal", { dataState, close, closeOnClickOutside });
</script>

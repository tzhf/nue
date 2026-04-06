<script setup lang="ts">
const { variant = "default" } = defineProps<{
  variant?: "default" | "primary" | "Type";
}>();

const baseClass =
  "bg-surface-dark border border-surface-light px-1 py-0.5 text-sm rounded-sm";

const variantClass = computed(() => {
  const variants = {
    Type: "text-blue-500",
    primary: "text-primary",
    default: "text-text",
  };
  return variants[variant];
});
</script>
<template>
  <code :class="[baseClass, variantClass]">
    <slot />
  </code>
</template>

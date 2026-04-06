<script setup lang="ts">
import { computed } from "vue";

const {
  size = "md",
  variant = "default",
  squared = false,
  disabled = false,
} = defineProps<{
  size?: "sm" | "md" | "lg";
  squared?: boolean;
  variant?: "default" | "primary" | "danger" | "warning";
  disabled?: boolean;
}>();

const baseClass =
  "inline-flex items-center gap-1 rounded-sm focus:outline-none transition-colors";

const sizeClass = computed(() => {
  const squaredSizes = {
    sm: "text-xs p-1",
    md: "text-sm p-1.5",
    lg: "p-2",
  };

  const sizes = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "px-6 py-2",
  };

  return squared ? squaredSizes[size] : sizes[size];
});

const variantClass = computed(() => {
  const variants = {
    primary: "bg-primary hover:bg-primary-dark text-black",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    warning: "bg-orange-400 hover:bg-orange-500 text-white",
    default: "bg-surface hover:bg-surface-dark",
  };
  return variants[variant];
});

const disabledClass = computed(() =>
  disabled ? "text-gray-400 grayscale opacity-70 pointer-events-none" : "",
);
</script>

<template>
  <button
    :class="[baseClass, sizeClass, variantClass, disabledClass]"
    :disabled
  >
    <slot />
  </button>
</template>

<template>
  <ClientOnly>
    <Button squared size="sm" class="hover:text-orange-400" @click="toggleTheme()">
      <Icon :name="colorMode.value === 'dark' ? 'lucide:moon' : 'lucide:sun'" />
    </Button>
  </ClientOnly>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

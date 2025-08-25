<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'

const isMobileNavbarOpen = ref(false)

// Close mobile menu when route changes
watch(
  () => useRoute().fullPath,
  () => {
    isMobileNavbarOpen.value = false
  }
)

// Close mobile menu when pressing escape key
onKeyStroke('Escape', (e) => {
  e.preventDefault()
  isMobileNavbarOpen.value = false
})
</script>

<template>
  <nav
    class="sticky top-0 h-[var(--topbar-height)] flex items-center bg-background/80 backdrop-blur text-sm px-2 select-none z-2"
    role="navigation"
  >
    <NavbarLogo />

    <!-- Desktop Menu -->
    <ul class="hidden md:flex space-x-1 w-full" role="menu">
      <div class="flex items-center space-x-1 ml-auto">
        <NuxtLink to="https://github.com/tzhf" target="_blank">
          <Button squared size="sm">
            <Icon name="lucide:github" />
          </Button>
        </NuxtLink>
        <NavbarColorButton />
      </div>
    </ul>

    <!-- Mobile Menu Button -->
    <button
      class="md:hidden ml-auto flex p-1 hover:bg-surface rounded-md transition-colors"
      @click="isMobileNavbarOpen = !isMobileNavbarOpen"
    >
      <Icon :name="isMobileNavbarOpen ? 'lucide:x' : 'lucide:menu'" />
    </button>

    <!-- Mobile Menu -->
    <Transition name="slide">
      <div
        v-if="isMobileNavbarOpen"
        class="md:hidden absolute left-0 top-[var(--topbar-height)] h-[calc(100vh-var(--topbar-height))] min-w-56 max-w-78 px-4 py-2 space-y-1 bg-background/80 backdrop-blur"
      >
        <Menu />
        <div class="flex justify-end"><NavbarColorButton /></div>
      </div>
    </Transition>
  </nav>

  <!-- Overlay Transition -->
  <Transition name="opacity">
    <div
      v-if="isMobileNavbarOpen"
      class="md:hidden fixed inset-0 bg-background/60 cursor-pointer z-1"
      @click="isMobileNavbarOpen = false"
    />
  </Transition>
</template>

<style scoped>
.opacity-enter-from,
.opacity-leave-to {
  opacity: 0;
}
.opacity-enter-active,
.opacity-leave-active {
  transition: opacity 0.2s ease-in-out;
}

.slide-enter-from,
.slide-leave-to {
  transform: translate(-100%);
}
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.2s ease-in-out;
}
</style>

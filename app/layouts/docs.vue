<script setup lang="ts">
// import type { ContentNavigationItem } from '@nuxt/content'
// const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
</script>

<template>
  <div class="min-h-screen max-w-[90rem] mx-auto">
    <Navbar />

    <div class="flex">
      <!-- Left side bar -->
      <aside
        class="hidden md:block sticky top-[var(--topbar-height)] h-[calc(100vh-var(--topbar-height))] min-w-48 max-w-56 overflow-auto overscroll-contain border-r border-surface text-sm px-4 py-2"
      >
        <!-- <ul class="space-y-1">
          <MenuItem
            v-for="menuItem in navigation"
            :key="menuItem.path"
            :menu-item="menuItem"
          />
        </ul> -->
      </aside>

      <slot />
    </div>
  </div>
</template>

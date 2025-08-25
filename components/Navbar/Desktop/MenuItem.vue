<script setup lang="ts">
import { NuxtLink } from '#components'

defineProps<{
  menuItem: MenuItem
}>()
</script>

<template>
  <li :class="menuItem.children && 'group relative'">
    <Component
      :is="!menuItem.children ? NuxtLink : 'button'"
      :to="menuItem.path"
      :target="menuItem.target"
      class="flex items-center text-nowrap gap-1 px-2 py-1 hover:bg-surface transition-colors rounded-md"
      :class="{ 'item-dropdown': menuItem.children }"
    >
      <Icon v-if="menuItem.icon" :name="menuItem.icon" size="1rem" />
      {{ menuItem.title }}
      <Icon
        v-if="menuItem.children"
        name="lucide:chevron-down"
        class="group-hover:rotate-180 transition-transform"
      />
    </Component>

    <!-- Dropdown -->
    <div
      v-if="menuItem.children"
      class="absolute left-0 invisible min-w-full scale-y-0 origin-top group-hover:visible group-hover:scale-y-100 group-focus-within:visible group-focus-within:scale-y-100 duration-100 pt-2"
    >
      <ul
        class="p-1 space-y-1 bg-background/80 backdrop-blur rounded-md"
        role="menu"
      >
        <NavbarDesktopMenuItem
          v-for="item in menuItem.children"
          :key="item.title"
          :menu-item="item"
        />
      </ul>
    </div>
  </li>
</template>

<style scoped>
a.router-link-exact-active,
.group:has(a.router-link-exact-active) .item-dropdown {
  background-color: var(--color-surface);
}
</style>

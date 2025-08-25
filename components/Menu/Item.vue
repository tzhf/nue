<script setup lang="ts">
const { menuItem } = defineProps<{
  menuItem: MenuItem
}>()

const route = useRoute()

const isActive = () => {
  return route.fullPath === menuItem.path
}

const hasActiveChildren = computed(() => {
  if (menuItem.children) {
    return menuItem.children.some(
      (item: MenuItem) => route.fullPath === item.path
    )
  }
  return false
})

const isOpen = ref(true)
</script>

<template>
  <li class="space-y-1">
    <NuxtLink
      :to="menuItem.path"
      :target="menuItem.target"
      class="w-full flex items-center gap-1 px-2 py-1 hover:bg-surface cursor-pointer transition-colors select-none rounded-md"
      :class="{ 'active-link': isActive() || hasActiveChildren }"
      @click="isOpen = !isOpen"
    >
      <Icon v-if="menuItem.icon" :name="menuItem.icon" />
      {{ menuItem.title }}
      <Icon
        v-if="menuItem.children"
        name="lucide:chevron-right"
        :class="['ml-auto transition-transform', { 'rotate-90': isOpen }]"
      />
    </NuxtLink>

    <!-- Dropdown -->
    <Collapsible v-if="menuItem.children" :is-open data-scope="menu-dropdown">
      <ul class="space-y-1 pl-2 ml-4 border-l">
        <MenuItem
          v-for="child in menuItem.children"
          :key="child.title"
          :menu-item="child"
        />
      </ul>
    </Collapsible>
  </li>
</template>

<style>
.active-link {
  background-color: var(--color-surface);
}

@keyframes slideDown {
  from {
    height: 0;
  }
  to {
    height: var(--height);
  }
}
@keyframes slideUp {
  from {
    height: var(--height);
  }
  to {
    height: 0;
  }
}

[data-scope='menu-dropdown'][data-state='open'] {
  animation: slideDown 250ms ease-in-out;
}
[data-scope='menu-dropdown'][data-state='closed'] {
  animation: slideUp 200ms ease-in-out;
}

/* .dropdown-enter-active,
.dropdown-leave-active {
  transition: max-height 250ms ease-in-out, opacity 250ms ease-in-out;
}
.dropdown-enter-from,
.dropdown-leave-to {
  max-height: 0;
  opacity: 0;
}
.dropdown-enter-to,
.dropdown-leave-from {
  max-height: 500px;
  opacity: 1;
} */
</style>

<script setup lang="ts">
const navigation: MenuItem[] = [
  {
    title: 'Components',
    icon: 'lucide:palette',
    // defaultOpen: true,
    path: '',
    children: [
      { title: 'Accordion', path: '/components/accordion' },
      { title: 'Button', path: '/components/button' },
      { title: 'Badge', path: '/components/badge' },
      { title: 'Code Highlighter', path: '/components/code-highlighter' },
      { title: 'Collapsible', path: '/components/collapsible' },
      { title: 'Clipboard', path: '/components/clipboard' },
      { title: 'Modal', path: '/components/modal' },
      { title: 'Table of contents', path: '/components/table-of-contents' }
    ]
  }
]
</script>

<template>
  <ul class="space-y-1" role="menu">
    <MenuItem v-for="menuItem in navigation" :key="menuItem.path" :menu-item />
  </ul>
</template>

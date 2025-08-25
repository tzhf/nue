<script setup lang="ts"></script>

<template>
  <div class="min-h-screen max-w-[90rem] mx-auto">
    <Navbar />

    <div class="flex">
      <!-- Left side bar -->
      <aside
        class="hidden md:block sticky top-[var(--topbar-height)] h-[calc(100vh-var(--topbar-height))] min-w-48 max-w-56 overflow-auto overscroll-contain border-r border-surface text-sm px-4 py-2"
      >
        <Menu />
      </aside>

      <!-- Main content -->
      <main class="min-w-0 w-full py-4 px-2 md:px-8">
        <slot />
      </main>

      <!-- Right side bar -->
      <aside
        class="hidden xl:block sticky top-[var(--topbar-height)] h-[calc(100vh-var(--topbar-height))] min-w-48 max-w-56 overflow-auto overscroll-contain text-sm py-2"
      >
        <div class="flex flex-col gap-2">
          <h3 class="font-bold">On this page</h3>
          <TableOfContents>
            <template #default="{ link }">
              <NuxtLink :to="link.id">{{ link.text }}</NuxtLink>
            </template>
          </TableOfContents>
        </div>
      </aside>
    </div>
  </div>
</template>

<style>
@reference "../assets/css/tailwind.css";

[data-scope='table-of-contents'][data-part='root'] {
  @apply border-l border-surface;
}
[data-scope='table-of-contents'][data-part='item'] {
  @apply py-1 -ml-px border-l border-transparent hover:border-l-primary/30 hover:font-semibold truncate;
}
[data-scope='table-of-contents'][data-part='item'][data-depth='2'] {
  @apply pl-3;
}
[data-scope='table-of-contents'][data-part='item'][data-depth='3'] {
  @apply pl-6;
}
[data-scope='table-of-contents'][data-part='item'][data-depth='4'] {
  @apply pl-9;
}
[data-scope='table-of-contents'][data-part='item'][data-state='active'] {
  @apply border-l-primary font-semibold;
}
</style>

<template>
  <div>
    <h1>Collapsible</h1>
    <p class="prose mb-4">An interactive component that can be expanded or collapsed.</p>
    <div class="space-y-2">
      <Button @click="isOpen = !isOpen">Toggle</Button>
      <Collapsible :is-open class="bg-surface p-4 rounded-md overflow-hidden">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo libero ipsum eos, aperiam quia
        culpa ipsam laboriosam nobis. Doloremque animi perferendis voluptas debitis hic
        necessitatibus unde alias minus, aliquid tempore!
      </Collapsible>
    </div>
  </div>
</template>

<script setup lang="ts">
const isOpen = ref(false)
</script>

<style scoped>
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

[data-scope='collapsible'][data-state='open'] {
  animation: slideDown 250ms ease-in-out;
}
[data-scope='collapsible'][data-state='closed'] {
  animation: slideUp 200ms ease-in-out;
}
</style>

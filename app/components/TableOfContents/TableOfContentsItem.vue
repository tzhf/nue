<script setup lang="ts">
const { link } = defineProps<{
  link: TocLink;
}>();

defineSlots<{
  default(props: {
    link: TocLink;
    isActive: boolean;
    activeHash: string;
  }): void;
}>();

const { activeHash } = inject("TOCContext") as {
  activeHash: Ref<string>;
};

const normalizedLink = {
  ...link,
  id: link.id.startsWith("#") ? link.id : `#${link.id}`,
};

const isActive = computed(() => normalizedLink.id === activeHash.value);
</script>

<template>
  <li>
    <div
      data-scope="table-of-contents"
      data-part="item"
      :data-depth="normalizedLink.depth"
      :data-state="isActive ? 'active' : ''"
    >
      <slot :link="normalizedLink" :is-active :active-hash />
    </div>

    <ul v-if="normalizedLink.children?.length">
      <TableOfContentsItem
        v-for="child in normalizedLink.children"
        :key="child.id"
        :link="child"
      >
        <!-- Forward slot to child items -->
        <template #default="slotProps">
          <slot
            :link="slotProps.link"
            :is-active="slotProps.isActive"
            :active-hash="slotProps.activeHash"
          />
        </template>
      </TableOfContentsItem>
    </ul>
  </li>
</template>

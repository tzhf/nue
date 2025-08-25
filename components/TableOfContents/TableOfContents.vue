<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    links?: TocLink[];
    selectors?: SelectorConfig[];
  }>(),
  {
    links: () => [],
    selectors: () => [
      { selector: "main h2", depth: 2 },
      { selector: "main h3", depth: 3 },
    ],
  },
);

const activeHash = ref("");
const resolvedLinks = ref<TocLink[]>([]);

let observer: IntersectionObserver | null = null;

function collectLinks(links: TocLink[]): TocLink[] {
  return links.flatMap((link) => [
    link,
    ...(link.children ? collectLinks(link.children) : []),
  ]);
}

function generateLinksFromDOM(): TocLink[] {
  const selectorLevelMap = new Map<string, number>();
  const selectorStrings: string[] = [];

  for (const config of props.selectors) {
    if (typeof config === "string") {
      selectorStrings.push(config);
      selectorLevelMap.set(config, 1);
    } else {
      selectorStrings.push(config.selector);
      selectorLevelMap.set(config.selector, config.depth);
    }
  }

  const combinedSelector = selectorStrings.join(", ");
  const elements = Array.from(document.querySelectorAll(combinedSelector));

  return elements
    .filter((el) => el.id)
    .map((el) => {
      const matchedSelector = selectorStrings.find((sel) => el.matches(sel));
      const level = matchedSelector
        ? (selectorLevelMap.get(matchedSelector) ?? 1)
        : 1;

      return {
        id: el.id,
        text: el.textContent?.trim() || "",
        depth: level,
        children: [],
      };
    });
}

function observe() {
  observer?.disconnect();

  resolvedLinks.value = props.links.length
    ? props.links
    : generateLinksFromDOM();

  const allLinks = collectLinks(resolvedLinks.value);

  const elements = allLinks
    .map((link) => document.getElementById(link.id))
    .filter((el): el is HTMLElement => el !== null);

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeHash.value = `#${entry.target.id}`;
          break;
        }
      }
    },
    {
      rootMargin: "0px 0px -70% 0px",
      threshold: 0.1,
    },
  );

  elements.forEach((el) => observer!.observe(el));
}

onMounted(() => {
  observe();
});

const route = useRoute();
watch(
  () => route.path,
  async () => {
    await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 0)); // Force one more tick
    observe();
  },
);

onBeforeUnmount(() => {
  observer?.disconnect();
});

provide("TOCContext", { activeHash });
</script>

<template>
  <ul
    v-if="resolvedLinks.length"
    data-scope="table-of-contents"
    data-part="root"
  >
    <TableOfContentsItem
      v-for="link in resolvedLinks"
      :key="link.id"
      :link="link"
    >
      <template #default="slotProps">
        <slot v-bind="slotProps" />
      </template>
    </TableOfContentsItem>
  </ul>
</template>

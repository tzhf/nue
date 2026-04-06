<script setup lang="ts">
import default_ from '~/snippets/accordion/default.txt?raw'
import multiple from '~/snippets/accordion/multiple.txt?raw'
import defaultExpanded from '~/snippets/accordion/default-expanded.txt?raw'
import animate from '~/snippets/accordion/animate.txt?raw'

const items = [
  {
    label: 'React',
    icon: 'lucide:github',
    content:
      'React is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.',
    defaultOpen: true,
  },
  {
    label: 'Vue',
    icon: 'lucide:github',
    content:
      'Vue is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.',
  },
  {
    label: 'Angular',
    icon: 'lucide:github',
    content:
      'Angular is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.',
  },
  {
    label: 'Blabla',
    icon: 'lucide:github',
    content:
      'Blabla is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.',
  },
]
</script>

<template>
  <h1>Accordion</h1>
  <p class="prose">A wrapper component that manages a list of collapsible sections.</p>

  <div class="my-8">
    <h2 id="default">Default</h2>
    <Accordion class="divide-y divide-surface-dark">
      <AccordionItem v-for="(item, index) in items" :key="index">
        <AccordionItemTrigger class="w-full flex items-center font-bold py-2">
          {{ item.label }}
          <AccordionItemIndicator class="ml-auto flex items-center">
            <Icon name="lucide:chevron-down" />
          </AccordionItemIndicator>
        </AccordionItemTrigger>
        <AccordionItemContent class="pb-4 pr-6 prose">
          {{ item.content }}
        </AccordionItemContent>
      </AccordionItem>
    </Accordion>
    <CodeHighlighterCopy :code="default_" lang="vue" />
  </div>

  <div class="my-8">
    <h2 id="multiple">Multiple</h2>
    <p class="prose mb-4">
      Use the <code>multiple</code> prop to allow multiple panels to be expanded simultaneously.
    </p>

    <Accordion multiple class="divide-y divide-surface-dark">
      <AccordionItem v-for="(item, index) in items" :key="index">
        <AccordionItemTrigger class="w-full flex items-center font-bold py-2">
          {{ item.label }}
          <AccordionItemIndicator class="ml-auto flex items-center">
            <Icon name="lucide:chevron-down" />
          </AccordionItemIndicator>
        </AccordionItemTrigger>
        <AccordionItemContent class="pb-4 pr-6 prose">
          {{ item.content }}
        </AccordionItemContent>
      </AccordionItem>
    </Accordion>
    <CodeHighlighterCopy :code="multiple" lang="vue" />
  </div>

  <div class="my-8">
    <h2 id="default-expanded">Default expanded</h2>
    <p class="prose mb-4">
      Set the <code>defaultValue</code> prop to specify which item should be expanded by default.
    </p>
    <Accordion class="divide-y divide-surface-dark">
      <AccordionItem v-for="(item, index) in items" :key="index" :default-open="item.defaultOpen">
        <AccordionItemTrigger class="w-full flex items-center font-bold py-2">
          {{ item.label }}
          <AccordionItemIndicator class="ml-auto flex items-center">
            <Icon name="lucide:chevron-down" />
          </AccordionItemIndicator>
        </AccordionItemTrigger>
        <AccordionItemContent class="pb-4 pr-6 prose">
          {{ item.content }}
        </AccordionItemContent>
      </AccordionItem>
    </Accordion>

    <CodeHighlighterCopy :code="defaultExpanded" lang="vue" />
  </div>

  <div class="my-8 flex flex-col gap-4">
    <h2 id="animate">Animate</h2>
    <p class="prose">
      Example with data attibutes.<br />
      This CSS uses data-scope, data-part, and data-state attributes to style and animate the
      accordion content and item-indicator icon.<br />
      Use the <code>--height</code> CSS variable to animate the size of the content when it expands
      or closes.
    </p>

    <CodeHighlighterCopy :code="animate" lang="css" />
  </div>
</template>

<style scoped>
@keyframes slideDown {
  from {
    opacity: 0;
    height: 0;
  }
  to {
    opacity: 1;
    height: var(--height);
  }
}
@keyframes slideUp {
  from {
    opacity: 1;
    height: var(--height);
  }
  to {
    opacity: 0;
    height: 0;
  }
}

[data-scope='accordion'][data-part='item-content'][data-state='open'] {
  animation: slideDown 250ms ease-in-out;
}
[data-scope='accordion'][data-part='item-content'][data-state='closed'] {
  animation: slideUp 200ms ease-in-out;
}

[data-scope='accordion'][data-part='item-indicator'] span {
  transition: transform 200ms ease-in-out;
}
[data-scope='accordion'][data-part='item-indicator'][data-state='open'] span {
  transform: rotate(-180deg);
}
</style>

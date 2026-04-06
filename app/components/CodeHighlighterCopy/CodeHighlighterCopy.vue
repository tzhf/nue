<script setup lang="ts">
import type { BuiltinLanguage } from "shiki";

const { code, lang } = defineProps<{
  code: string;
  lang: BuiltinLanguage;
}>();
</script>

<template>
  <CodeHighlighter
    :code
    :lang
    class="relative overflow-auto p-4 bg-neutral-800 text-sm rounded-sm"
  >
    <ClientOnly>
      <Clipboard v-slot="{ copy, copied }" :source="code">
        <Button squared class="absolute top-2 right-2" @click="copy">
          <span v-if="copied" class="inline-flex gap-1">
            Copied
            <Icon name="lucide:clipboard-check" />
          </span>
          <Icon v-else name="lucide:clipboard" />
        </Button>
      </Clipboard>
    </ClientOnly>
  </CodeHighlighter>
</template>

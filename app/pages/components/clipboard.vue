<script setup lang="ts">
import basicUsage from "~/snippets/clipboard/basic-usage.txt?raw";
import withNuxt from "~/snippets/clipboard/with-nuxt.txt?raw";

const text = ref("Test");
</script>

<template>
  <h1>Clipboard</h1>
  <p class="prose">
    A simple wrapper around <Code>vueuse</Code> <Code>useClipboard</Code>.
  </p>

  <div class="my-8">
    <h2 id="basic-usage">Basic usage</h2>
    <div class="flex items-center gap-2">
      <input v-model="text" />

      <ClientOnly>
        <Clipboard v-slot="{ copy, copied }" :source="text">
          <Button squared @click="copy">
            <Icon v-if="copied" name="lucide:clipboard-check" />
            <Icon v-else name="lucide:clipboard" />
          </Button>
        </Clipboard>
      </ClientOnly>
    </div>

    <CodeHighlighterCopy :code="basicUsage" lang="vue" />
  </div>
  <div class="my-8">
    <h2 id="with-nuxt">With Nuxt</h2>
    <p class="prose">
      With Nuxt don't forget to wrap it in <Code>ClientOnly</Code>
    </p>
    <CodeHighlighterCopy :code="withNuxt" lang="vue" />
  </div>
</template>

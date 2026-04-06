<script setup lang="ts">
import basicUsage from '~/snippets/code-highlighter/basic-usage.txt?raw'
import themes from '~/snippets/code-highlighter/themes.txt?raw'
import withClipboard from '~/snippets/code-highlighter/with-clipboard.txt?raw'
</script>

<template>
  <h1>Code Highlighter</h1>
  <p class="prose">A wrapper around Shiki</p>

  <div class="my-8">
    <h2 id="basic-usage">Basic usage</h2>
    <CodeHighlighter
      :code="basicUsage"
      lang="vue"
      class="p-4 bg-neutral-800 text-sm rounded-sm"
    />
  </div>

  <div class="my-8">
    <h2 id="themes">Themes</h2>
    <p class="prose">
      Change theme with <Code>theme</Code> prop, list of available Shiki bundled
      themes
      <NuxtLink to="https://shiki.style/themes" target="__black">here</NuxtLink
      >. default
      <Code>github-dark-default</Code>
    </p>
    <CodeHighlighter
      :code="themes"
      lang="vue"
      theme="andromeeda"
      class="p-4 bg-neutral-800 text-sm overflow-auto rounded-sm"
    />
  </div>

  <div class="my-8">
    <h2 id="with-clipboard">With clipboard</h2>
    <CodeHighlighterCopy :code="withClipboard" lang="vue" />
  </div>
</template>

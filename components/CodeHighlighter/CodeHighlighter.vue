<script setup lang="ts">
import { codeToHtml, type BuiltinLanguage, type BuiltinTheme } from 'shiki'

const {
  code,
  lang,
  theme = 'github-dark-default',
} = defineProps<{
  code: string
  lang: BuiltinLanguage
  theme?: BuiltinTheme
}>()

const parsedCode = await codeToHtml(code, {
  theme,
  lang,
})
</script>

<template>
  <div>
    <div v-html="parsedCode" />
    <slot />
  </div>
</template>

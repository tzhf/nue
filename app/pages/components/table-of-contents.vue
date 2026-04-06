<script setup lang="ts">
import basicUsageWithoutProps from "~/snippets/table-of-contents/basic-usage-without-props.txt?raw";
import basicUsageWithProps from "~/snippets/table-of-contents/basic-usage-with-props.txt?raw";
import basicUsageWithNuxtContent from "~/snippets/table-of-contents/basic-usage-with-nuxt-content.txt?raw";
import stylingWithAttributes from "~/snippets/table-of-contents/styling-with-attributes.txt?raw";
import stylingWithClasses from "~/snippets/table-of-contents/styling-with-classes.txt?raw";
import types from "~/snippets/table-of-contents/types.txt?raw";

const rootProps = {
  columns: ["Prop", "Type", "Required", "Default", "Description"],
  rows: [
    [
      "links",
      "TocLink[]",
      "false",
      "null",
      "Optional array of TOC items. If not provided, the component will scan the DOM for headings (main h2, main h3 by default).",
    ],
    [
      "selectors",
      "SelectorConfig[]",
      "false",
      "[{ selector: 'main h2', depth: 2 }, { selector: 'main h3', depth: 3 }]",
      "DOM selectors used to find headings when :links prop is not provided.",
    ],
  ],
};

const rootDataAttributes = {
  columns: ["Data Attribute", "Value", "Description"],
  rows: [
    ["[data-scope]", '"table-of-contents"', "Component namespace"],
    ["[data-part]", '"root"', "Root container"],
  ],
};

const slot = {
  columns: ["Prop", "Type", "Description"],
  rows: [
    ["link", "TocLink", "The current TOC item"],
    [
      "isActive",
      "boolean",
      "Whether this link matches the current scroll position",
    ],
    ["activeHash", "string", "The current active anchor hash"],
  ],
};

const slotDataAttributes = {
  columns: ["Data Attribute", "Value", "Description"],
  rows: [
    ["[data-scope]", '"table-of-contents"', "Component namespace"],
    ["[data-part]", '"item"', "Individual TOC item"],
    ["[data-depth]", "number", "Corresponds to heading level"],
    [
      "[data-state]",
      '"active"',
      "If present, indicates the currently active link",
    ],
  ],
};
</script>

<template>
  <h1>Table of contents</h1>
  <p class="prose">
    The Table Of Contents component dynamically generates a table of contents
    (TOC) from the page headings. It detects active headings via scroll position
    using IntersectionObserver.
  </p>

  <div class="my-8">
    <div class="my-6">
      <h2 id="basic-usage">Basic usage</h2>
      <h3 id="basic-usage-without-props">Without props</h3>
      <p class="prose">
        When used without props, the component scans the page DOM for headings
        (main h2, main h3 by default). Make sure each heading has a unique id.
      </p>
      <CodeHighlighterCopy :code="basicUsageWithoutProps" lang="vue" />
    </div>

    <div class="my-6">
      <h3 id="basic-usage-with-props">With props</h3>
      <p class="prose">
        If you already have a list of table of contents links, you can pass them
        manually via the :links prop.
      </p>
      <CodeHighlighterCopy :code="basicUsageWithProps" lang="vue" />
    </div>

    <div class="my-6">
      <h3 id="basic-usage-with-nuxt-content">With Nuxt Content</h3>
      <p class="prose">
        You can use the component with Nuxt Content to display the TOC extracted
        from your Markdown files.
      </p>
      <CodeHighlighterCopy :code="basicUsageWithNuxtContent" lang="vue" />
    </div>
  </div>

  <div class="my-8">
    <h2 id="styling">Styling</h2>

    <h3 id="styling-with-attributes">With data attributes</h3>
    <p class="prose">
      This approach relies on the component’s internal data-* attributes for
      styling.
    </p>
    <div class="my-6">
      <CodeHighlighterCopy :code="stylingWithAttributes" lang="vue" />
    </div>

    <h3 id="styling-with-classes">With utility classes</h3>
    <p class="prose">
      You can access <Code>isActive</Code> from the slot and apply classes
      directly.
    </p>
    <div class="my-6">
      <CodeHighlighterCopy :code="stylingWithClasses" lang="vue" />
    </div>
  </div>

  <div class="my-8">
    <h2 id="api-reference">API Reference</h2>

    <h3 id="types">Types</h3>
    <div class="my-6">
      <CodeHighlighterCopy :code="types" lang="ts" />
    </div>

    <h3 id="root">Root</h3>
    <div class="my-6">
      <Table :data="rootProps">
        <template #column0="{ cell }">
          <Code :variant="'primary'">{{ cell }}</Code>
        </template>
        <template #column1="{ cell }">
          <Code :variant="'Type'">{{ cell }}</Code>
        </template>
        <template #column2="{ cell }">
          <Code>{{ cell }}</Code>
        </template>
        <template #column3="{ cell }">
          <Code>{{ cell }}</Code>
        </template>
      </Table>
    </div>

    <div class="my-6">
      <Table :data="rootDataAttributes">
        <template #column0="{ cell }">
          <Code :variant="'primary'">{{ cell }}</Code>
        </template>
        <template #column1="{ cell }">
          <Code :variant="'Type'">{{ cell }}</Code>
        </template>
      </Table>
    </div>

    <h3 id="slot">Slot</h3>
    <div class="my-6">
      <Table :data="slot">
        <template #column0="{ cell }">
          <Code :variant="'primary'">{{ cell }}</Code>
        </template>
        <template #column1="{ cell }">
          <Code :variant="'Type'">{{ cell }}</Code>
        </template>
      </Table>
    </div>

    <div class="my-6">
      <Table :data="slotDataAttributes">
        <template #column0="{ cell }">
          <Code :variant="'primary'">{{ cell }}</Code>
        </template>
        <template #column1="{ cell }">
          <Code :variant="'Type'">{{ cell }}</Code>
        </template>
      </Table>
    </div>
  </div>
</template>

<script setup lang="ts">
import basicUsage from "~/snippets/modal/basic-usage.txt?raw";
import closeOnEscape from "~/snippets/modal/close-on-escape.txt?raw";
import closeOnClickOutside from "~/snippets/modal/close-on-click-outside.txt?raw";
import animate from "~/snippets/modal/animate.txt?raw";

const rootProps = {
  columns: ["Prop", "Type", "Required", "Default", "Description"],
  rows: [
    [
      "v-model:is-open",
      "boolean",
      "true",
      "—",
      "Controls the visibility of the modal.",
    ],
    [
      "close-on-escape",
      "boolean",
      "false",
      "false",
      "Allows the modal to close when the Escape key is pressed.",
    ],
    [
      "close-on-close-on-click-outside",
      "boolean",
      "false",
      "false",
      "Allows the modal to close when clicking outside the modal content.",
    ],
  ],
};
const rootDataAttributes = {
  columns: ["Data Attribute", "Value", "Description"],
  rows: [
    ["[data-scope]", "modal", "Component namespace"],
    ["[data-part]", "root", "Root container"],
    ["[data-state]", "open | closed", "Current state of the modal root"],
  ],
};

const backdropDataAttributes = {
  columns: ["Data Attribute", "Value", "Description"],
  rows: [
    ["[data-scope]", "modal", "Component namespace"],
    ["[data-part]", "backdrop", "Backdrop container"],
    ["[data-state]", "open | closed", "Current state of the backdrop"],
  ],
};

const contentDataAttributes = {
  columns: ["Data Attribute", "Value", "Description"],
  rows: [
    ["[data-scope]", "modal", "Component namespace"],
    ["[data-part]", "content", "Modal content"],
    ["[data-state]", "open | closed", "Current state of the modal content"],
  ],
};

const modal1Open = ref(false);
const modal2Open = ref(false);
const modal3Open = ref(false);
</script>

<template>
  <h1>Modal</h1>
  <p class="prose mb-4">
    A modal window that appears on top of the main content.
  </p>

  <div class="my-8">
    <h2 id="basic-usage">Basic usage</h2>
    <Button @click="modal1Open = true">{{
      modal1Open ? "Close" : "Open"
    }}</Button>

    <Teleport to="body">
      <Modal v-model:is-open="modal1Open">
        <ModalBackdrop class="modal-backdrop">
          <ModalContent class="modal-content">
            <button class="ml-auto float-end" @click="modal1Open = false">
              <Icon name="lucide:x" />
            </button>
            <h1>Modal</h1>
            <div class="prose">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Hic vero
              deserunt exerci tationem dolores eius, assumenda harum alias a
              obcaecati atque odit quibusdam culpa. Debitis animi sint aliquam
              cumque necessitatibus quidem.
            </div>
          </ModalContent>
        </ModalBackdrop>
      </Modal>
    </Teleport>

    <CodeHighlighterCopy :code="basicUsage" lang="vue" />
  </div>

  <div class="my-8">
    <h2 id="props">Props</h2>
    <h3 id="close-on-escape">Close on escape</h3>

    <Button @click="modal2Open = true">Open</Button>
    <Teleport to="body">
      <Modal v-model:is-open="modal2Open" close-on-escape>
        <ModalBackdrop class="modal-backdrop">
          <ModalContent class="modal-content">
            <button class="ml-auto float-end" @click="modal2Open = false">
              <Icon name="lucide:x" />
            </button>
            <h1>Modal</h1>
            <div class="prose">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Hic vero
              deserunt exercitationem dolores eius, assumenda harum alias a
              obcaecati atque odit quibusdam culpa. Debitis animi sint aliquam
              cumque necessitatibus quidem.
            </div>
          </ModalContent>
        </ModalBackdrop>
      </Modal>
    </Teleport>

    <CodeHighlighterCopy :code="closeOnEscape" lang="vue" />

    <h3 id="close-on-click-outside">Close on click outside</h3>

    <Button @click="modal3Open = true">Open</Button>
    <Teleport to="body">
      <Modal v-model:is-open="modal3Open" close-on-click-outside>
        <ModalBackdrop class="modal-backdrop">
          <ModalContent class="modal-content">
            <button class="ml-auto float-end" @click="modal3Open = false">
              <Icon name="lucide:x" />
            </button>
            <h1>Modal</h1>
            <div class="prose">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Hic vero
              deserunt exercitationem dolores eius, assumenda harum alias a
              obcaecati atque odit quibusdam culpa. Debitis animi sint aliquam
              cumque necessitatibus quidem.
            </div>
          </ModalContent>
        </ModalBackdrop>
      </Modal>
    </Teleport>

    <CodeHighlighterCopy :code="closeOnClickOutside" lang="vue" />
  </div>

  <div class="my-8">
    <h2 id="animate">Animate</h2>
    <h3 id="animate-with-attributes">With data attributes</h3>

    <CodeHighlighterCopy :code="animate" lang="vue" />
  </div>

  <div class="my-8">
    <h2 id="api-reference">API Reference</h2>
    <h3 id="root">Root</h3>
    <div class="my-6">
      <Table :data="rootProps" />
    </div>
    <div class="my-6">
      <Table :data="rootDataAttributes" />
    </div>

    <h3 id="modal-backdrop">Modal Backdrop</h3>
    <div class="my-6">
      <Table :data="backdropDataAttributes" />
    </div>
    <h3 id="modal-content">Modal Content</h3>
    <div class="my-6">
      <Table :data="contentDataAttributes" />
    </div>
  </div>
</template>

<style>
@reference "~/assets/css/tailwind.css";

.modal-backdrop {
  @apply fixed inset-0 flex justify-center items-center bg-black/50 backdrop-blur z-10;
}

.modal-content {
  @apply p-4 max-w-2xl bg-surface rounded-md;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
[data-scope="modal"][data-part="backdrop"][data-state="open"] {
  animation: fadeIn 200ms;
}
[data-scope="modal"][data-part="backdrop"][data-state="closed"] {
  animation: fadeOut 200ms forwards;
}

@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.25);
  }
  100% {
    transform: scale(1);
  }
}
@keyframes bounce-out {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.25);
  }
  100% {
    transform: scale(0);
  }
}
[data-scope="modal"][data-part="content"][data-state="open"] {
  animation: bounce-in 250ms;
}
[data-scope="modal"][data-part="content"][data-state="closed"] {
  animation: bounce-out 250ms;
}
</style>

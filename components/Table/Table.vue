<script setup lang="ts">
defineProps<{
  data: {
    columns: string[];
    rows: string[][];
  };
}>();
</script>

<template>
  <div class="overflow-auto">
    <table>
      <thead>
        <tr>
          <th
            v-for="(header, i) in data.columns"
            :key="`header-${i}`"
            class="header-item"
          >
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in data.rows" :key="`row-${rowIndex}`">
          <td
            v-for="(cell, cellIndex) in row"
            :key="`cell-${rowIndex}-${cellIndex}`"
          >
            <slot :name="`column${cellIndex}`" :cell="cell" :row="row">
              {{ cell }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

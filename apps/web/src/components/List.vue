<script setup lang="ts">
import type { Item } from "@/assets/types";

defineProps<{
  items: Item[];
}>();
</script>

<template>
  <h2>Latest Feedback ({{ items.length }})</h2>
  <ul v-if="items.length">
    <li v-for="item in items.slice().reverse()" :key="item.id">{{ item.feedback }}</li>
  </ul>
</template>

<style scoped>
h2 {
  font-size: 1rem;
  margin-bottom: 1rem;
}

ul {
  padding: 0;
  gap: 0.25rem;
  display: flex;
  list-style-type: none;
  flex-direction: column;

  li {
    padding: 1rem;
    border-radius: 0.2rem;
    background-color: lightgray;
  }
}
</style>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import type { Item } from "./assets/types";

import Form from "./components/Form.vue";
import List from "./components/List.vue";

const items = ref<Item[]>([]);

onMounted(async () => {
  try {
    const response = await fetch("/api/feedback");

    if (!response.ok) {
      return;
    }

    const result = await response.json();
    items.value = result.message;
  } catch (e) {
    const message = e instanceof Error ? e.message : "An unexpected error occurred";
    console.error(message);
  }
});
</script>

<template>
  <main>
    <h1>Vue Feedback</h1>
    <Form v-model="items" />
    <List :items />
  </main>
</template>

<style scoped>
main {
  max-width: 24rem;
  margin: 4rem auto;
}

h1 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid darkgray;
}
</style>

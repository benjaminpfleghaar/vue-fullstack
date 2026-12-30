<script setup lang="ts">
import { ref } from "vue";
import { feedbackSchema } from "shared";
import type { Item } from "@/assets/types.ts";

const items = defineModel<Item[]>({ required: true });

const error = ref("");
const success = ref("");
const feedback = ref("");
const loading = ref(false);

const ERROR_MSG = "An unexpected error occurred";

async function handleSubmit() {
  try {
    error.value = "";
    success.value = "";
    loading.value = true;

    const parsed = feedbackSchema.safeParse(feedback.value);

    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? ERROR_MSG);
    }

    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ feedback: parsed.data }),
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();

    feedback.value = "";
    items.value.push(result.message);
    success.value = "Feedback sent successfully";
  } catch (e) {
    const message = e instanceof Error ? e.message : ERROR_MSG;
    error.value = message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <label for="feedback">Feedback</label>
    <input
      type="text"
      id="feedback"
      v-model.trim="feedback"
      placeholder="Enter your feedback"
      :disabled="loading"
      maxlength="50"
      required
    />
    <button type="submit" :disabled="loading">
      {{ loading ? "Sending..." : "Submit feedback" }}
    </button>
    <p v-if="error" class="error"><strong>Error:</strong> {{ error }}</p>
    <p v-else-if="success" class="success">{{ success }}</p>
  </form>
</template>

<style scoped>
form {
  gap: 0.5rem;
  display: flex;
  margin-bottom: 1rem;
  padding-bottom: 1.5rem;
  flex-direction: column;
  border-bottom: 1px solid darkgray;

  label {
    font-weight: bold;
    font-size: 0.75rem;
  }

  input {
    height: 2rem;
    font-size: 1rem;
    padding: 0.4rem;
  }

  button {
    height: 2rem;
    cursor: pointer;
    font-weight: bold;
    font-size: 0.75rem;

    &:disabled {
      cursor: default;
    }
  }

  p {
    color: white;
    padding: 0.75rem;
    font-size: 0.75rem;
    border-radius: 0.2rem;

    &.error {
      background-color: crimson;
    }

    &.success {
      background-color: green;
    }
  }
}
</style>

<template>
  <form @submit.prevent="onSubmit" class="space-y-3">
    <div>
      <label class="block text-sm font-medium text-slate-700">Name</label>
      <input
        v-model="name"
        type="text"
        class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
    </div>
    <div>
      <label class="block text-sm font-medium text-slate-700">Email</label>
      <input
        v-model="email"
        type="email"
        class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
    </div>
    <button
      type="submit"
      class="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      Book
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  (e: "submit", payload: { name: string; email: string }): void;
}>();

const name = ref("");
const email = ref("");

function onSubmit() {
  emit("submit", { name: name.value, email: email.value });
}
</script>



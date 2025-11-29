<template>
  <form @submit.prevent="onSubmit" class="space-y-3">
    <div>
      <label class="block text-sm font-medium text-slate-700">Email to cancel</label>
      <input
        v-model="email"
        type="email"
        class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
        required
      />
    </div>
    <button
      type="submit"
      class="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
    >
      Cancel Booking
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  (e: "submit", email: string): void;
}>();

const email = ref("");

function onSubmit() {
  emit("submit", email.value);
}
</script>



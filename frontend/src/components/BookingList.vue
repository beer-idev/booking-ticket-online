<template>
  <div>
    <h2 class="text-lg font-semibold mb-2">Bookings</h2>
    <table class="min-w-full text-sm border border-slate-200 rounded-md overflow-hidden">
      <thead class="bg-slate-100">
        <tr>
          <th class="px-3 py-2 text-left">#</th>
          <th class="px-3 py-2 text-left">Name</th>
          <th class="px-3 py-2 text-left">Email</th>
          <th class="px-3 py-2 text-left">Created At</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(b, idx) in bookings" :key="b.id" class="border-t border-slate-200">
          <td class="px-3 py-2">{{ idx + 1 }}</td>
          <td class="px-3 py-2">{{ b.name }}</td>
          <td class="px-3 py-2">{{ b.email }}</td>
          <td class="px-3 py-2">
            {{ new Date(b.createdAt).toLocaleString() }}
          </td>
        </tr>
        <tr v-if="!bookings.length">
          <td colspan="4" class="px-3 py-3 text-center text-slate-500">
            No bookings yet.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { Booking } from "../services/api";

defineProps<{
  bookings: Booking[];
}>();
</script>



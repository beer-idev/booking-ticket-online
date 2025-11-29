<template>
  <div class="max-w-5xl mx-auto bg-white rounded-xl shadow p-6">
    <h1 class="text-2xl font-semibold mb-1">Admin – Booking Overview</h1>
    <p class="text-sm text-slate-600 mb-4">
      View all bookings and available seats. Auto-refreshes every 5 seconds.
    </p>

    <div
      v-if="data"
      class="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
    >
      <div>Status: {{ data.status }}</div>
      <div>Available seats: {{ data.availableSeats }}</div>
      <div>Total seats: {{ totalSeats }}</div>
    </div>

    <BookingList v-if="data" :bookings="data.bookings" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, computed } from "vue";
import BookingList from "../components/BookingList.vue";
import { fetchBookings, type BookingStatusResponse } from "../services/api";

const data = ref<BookingStatusResponse | null>(null);
let timer: number | null = null;

const totalSeats = computed(() => {
  if (!data.value) return 0;
  return data.value.bookings.length + data.value.availableSeats;
});

async function load() {
  try {
    data.value = await fetchBookings();
  } catch (e) {
    console.error(e);
  }
}

onMounted(() => {
  load();
  timer = window.setInterval(load, 5000);
});

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer);
  }
});
</script>



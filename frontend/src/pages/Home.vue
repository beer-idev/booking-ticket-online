<template>
  <div class="max-w-5xl mx-auto bg-white rounded-xl shadow p-6">
    <h1 class="text-2xl font-semibold mb-1">Online Ticket Booking</h1>
    <p class="text-sm text-slate-600 mb-4">
      Book and cancel tickets. Capacity-aware with real-time status and notifications.
    </p>

    <div
      v-if="status"
      class="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
    >
      <div>
        Status:
        <span
          class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
          :class="status.status === 'full' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'"
        >
          {{ status.status }}
        </span>
      </div>
      <div>Available seats: {{ status.availableSeats }}</div>
    </div>

    <div v-if="notification" class="mb-3">
      <div
        class="flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
        :class="
          notificationType === 'warning'
            ? 'border-amber-300 bg-amber-50 text-amber-800'
            : 'border-blue-300 bg-blue-50 text-blue-800'
        "
      >
        <span>{{ notification }}</span>
      </div>
    </div>

    <div v-if="error" class="mb-3">
      <div class="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
        {{ error }}
      </div>
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <h2 class="text-lg font-semibold mb-2">Book Ticket</h2>
        <BookingForm @submit="handleBook" />
      </div>
      <div>
        <h2 class="text-lg font-semibold mb-2">Cancel Booking</h2>
        <CancelForm @submit="handleCancel" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import BookingForm from "../components/BookingForm.vue";
import CancelForm from "../components/CancelForm.vue";
import { cancelBookingApi, createBookingApi, fetchBookings, type BookingStatusResponse } from "../services/api";

const status = ref<BookingStatusResponse | null>(null);
const notification = ref<string | null>(null);
const notificationType = ref<"warning" | "info">("info");
const error = ref<string | null>(null);

function setNotification(msg: string, type: "warning" | "info" = "info") {
  notification.value = msg;
  notificationType.value = type;
}

async function loadStatus() {
  try {
    const data = await fetchBookings();
    status.value = data;
  } catch (e) {
    console.error(e);
    error.value = "Cannot load booking status.";
  }
}

onMounted(() => {
  loadStatus();
});

async function handleBook(payload: { name: string; email: string }) {
  error.value = null;
  notification.value = null;
  try {
    const res = await createBookingApi(payload.name, payload.email);
    if (res.notification) {
      const type = res.notification.includes("เต็ม") ? "warning" : "info";
      setNotification(res.notification, type);
    } else {
      setNotification(res.message, "info");
    }
    await loadStatus();
  } catch (e: any) {
    const msg = e?.response?.data?.message || "Booking failed.";
    if (msg.includes("เต็ม")) {
      setNotification("⚠️ ขณะนี้เต็มแล้ว", "warning");
    } else {
      error.value = msg;
    }
  }
}

async function handleCancel(email: string) {
  error.value = null;
  notification.value = null;
  try {
    const res = await cancelBookingApi(email);
    if (res.notification) {
      setNotification(res.notification, "info");
    } else {
      setNotification(res.message, "info");
    }
    await loadStatus();
  } catch (e: any) {
    const msg = e?.response?.data?.message || "Cancel failed.";
    error.value = msg;
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 flex flex-col">
    <nav class="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
      <div class="font-semibold">Online Booking</div>
      <div class="flex gap-4 text-sm">
        <RouterLink
          to="/"
          class="hover:text-blue-300"
          :class="{ 'border-b-2 border-blue-500 pb-1': $route.path === '/' }"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/admin"
          class="hover:text-blue-300"
          :class="{ 'border-b-2 border-blue-500 pb-1': $route.path === '/admin' }"
        >
          Admin
        </RouterLink>
        <RouterLink
          to="/map"
          class="hover:text-blue-300"
          :class="{ 'border-b-2 border-blue-500 pb-1': $route.path === '/map' }"
        >
          Map
        </RouterLink>
      </div>
    </nav>

    <main class="flex-1 p-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>



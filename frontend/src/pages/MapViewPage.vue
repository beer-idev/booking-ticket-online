<template>
  <div class="max-w-5xl mx-auto bg-white rounded-xl shadow p-6">
    <h1 class="text-2xl font-semibold mb-1">GIS Map</h1>
    <p class="text-sm text-slate-600 mb-4">
      Example Leaflet map rendering GeoJSON data from <code>/public/geojson</code>.
    </p>
    <MapView />
  </div>
</template>

<script setup lang="ts">
import MapView from "../components/MapView.vue";
</script>



<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold">GIS Map</h2>
      <span class="text-xs text-slate-500">
        Leaflet + GeoJSON from {{ geojsonSourceLabel }}
      </span>
    </div>
    <div ref="mapContainer" class="h-96 rounded-lg border border-slate-200 overflow-hidden"></div>
    <div class="text-xs text-slate-600">
      <strong>Legend:</strong> Example polygon from sample GeoJSON.
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from "vue";
import L, { Map as LMap, GeoJSON } from "leaflet";
import "leaflet/dist/leaflet.css";

const mapContainer = ref<HTMLDivElement | null>(null);
let map: LMap | null = null;
let geoLayer: GeoJSON | null = null;
const geojsonUrl =
  import.meta.env.VITE_GEOJSON_URL ||
  "/geojson/sample.geojson"; // allow external source via env

const geojsonSourceLabel = computed(() =>
  geojsonUrl.startsWith("http") ? geojsonUrl : "/public/geojson"
);

async function loadGeoJson() {
  const res = await fetch(geojsonUrl);
  if (!res.ok) throw new Error(`GeoJSON fetch failed: ${res.status}`);
  return res.json();
}

onMounted(async () => {
  if (!mapContainer.value) return;

  map = L.map(mapContainer.value).setView([13.736717, 100.523186], 6); // Center on Thailand

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  try {
    const data = await loadGeoJson();
    geoLayer = L.geoJSON(data).addTo(map);
    map.fitBounds(geoLayer.getBounds());
  } catch (e) {
    console.error("Failed to load GeoJSON", e);
  }
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }
});
</script>



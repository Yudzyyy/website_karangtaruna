<template>
  <div class="pt-20 bg-white">
    <section class="py-20">
      <div class="container mx-auto px-6">
        <!-- Header -->
        <div class="mb-12">
          <h2 class="section-title">Peta Wilayah</h2>
          <p class="text-gray-600 text-lg mt-6">
            Jelajahi lokasi dan area kegiatan {{ siteData.organization.name }}
          </p>
        </div>

        <!-- Filter Buttons -->
        <div class="card p-6 mb-6">
          <div class="flex flex-wrap gap-3">
            <button
              v-for="category in siteData.map.categories"
              :key="category.id"
              @click="filterCategory = category.id"
              :class="[
                'px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-md',
                filterCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700'
              ]"
            >
              <i :class="category.icon" class="mr-2"></i>
              {{ category.name }}
            </button>
          </div>
        </div>

        <!-- Map Container -->
        <div ref="mapContainer" class="h-96 md:h-[500px] rounded-3xl shadow-xl"></div>

        <!-- Legend -->
        <div class="card mt-6">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i class="fas fa-map-marked-alt mr-3 text-accent"></i>
            Legenda Peta
          </h3>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div
              v-for="category in siteData.map.categories.filter(c => c.id !== 'all')"
              :key="category.id"
              class="flex items-center bg-gray-50 px-4 py-3 rounded-xl"
            >
              <div
                class="w-6 h-6 rounded-full mr-3 flex items-center justify-center text-xs text-white"
                :style="{ backgroundColor: category.color }"
              >
                <i :class="category.icon"></i>
              </div>
              <span class="font-medium text-gray-700">{{ category.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { siteData } from '@/data/siteData'

const mapContainer = ref(null)
const filterCategory = ref('all')
let map = null
let markers = []

const initMap = () => {
  // Initialize map
  map = L.map(mapContainer.value).setView(
    [siteData.map.center.lat, siteData.map.center.lng],
    siteData.map.zoom
  )

  // Add tile layer
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map)

  // Add boundary polygon
  L.polygon(siteData.map.boundary, {
    color: '#DC2626',
    fillColor: '#FCD34D',
    fillOpacity: 0.2,
    weight: 3
  })
    .addTo(map)
    .bindPopup(`
      <div style="padding: 10px;">
        <b>Wilayah ${siteData.organization.name}</b><br>
        Area Kegiatan Karang Taruna
      </div>
    `)

  // Add markers
  updateMarkers()
}

const updateMarkers = () => {
  // Remove existing markers
  markers.forEach(marker => map.removeLayer(marker))
  markers = []

  // Filter locations
  const filteredLocations =
    filterCategory.value === 'all'
      ? siteData.map.locations
      : siteData.map.locations.filter(loc => loc.category === filterCategory.value)

  // Add new markers
  filteredLocations.forEach(location => {
    const category = siteData.map.categories.find(c => c.id === location.category)

    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          background: linear-gradient(135deg, ${category.color}, #FCD34D);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 18px;
          border: 3px solid white;
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.4);
        ">
          <i class="${category.icon}"></i>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    })

    const marker = L.marker([location.lat, location.lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(`
        <div style="padding: 15px; min-width: 200px;">
          <h3 style="font-weight: 700; margin-bottom: 8px; color: #DC2626; font-size: 16px;">
            <i class="${category.icon}" style="margin-right: 8px;"></i>
            ${location.name}
          </h3>
          <p style="margin: 0 0 8px 0; font-size: 13px; color: #666;">
            ${location.desc}
          </p>
          <div style="
            display: inline-block;
            background: linear-gradient(135deg, #DC2626, #FCD34D);
            color: white;
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 11px;
            font-weight: 600;
          ">
            ${category.name}
          </div>
        </div>
      `)

    markers.push(marker)
  })
}

// Watch for filter changes
watch(filterCategory, () => {
  if (map) {
    updateMarkers()
  }
})

onMounted(() => {
  initMap()
})
</script>

<style scoped>
/* Leaflet map needs explicit height */
#map {
  height: 500px;
}
</style>

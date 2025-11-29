<template>
  <div class="pt-20 bg-gray-50">
    <section class="py-20">
      <div class="container mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="section-title">Galeri Kegiatan</h2>
          <p class="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Dokumentasi momen-momen berharga dalam setiap kegiatan {{ siteData.organization.name }}
          </p>
        </div>

        <!-- Gallery Grid -->
        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="item in siteData.gallery"
            :key="item.title"
            class="gallery-item group"
          >
            <!-- Background Image -->
            <div 
              class="gallery-bg"
              :style="item.image ? `background-image: url(${item.image})` : ''"
            ></div>

            <!-- Icon fallback (kalau foto nggak ada) -->
            <div v-if="!item.image" class="absolute inset-0 flex items-center justify-center">
              <i :class="item.icon" class="text-white text-7xl opacity-50"></i>
            </div>
            
            <!-- Overlay Info -->
            <div class="gallery-overlay">
              <h3 class="text-white font-bold text-xl mb-2">{{ item.title }}</h3>
              <p class="text-white text-sm opacity-90">{{ item.date }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { siteData } from '@/data/siteData'
</script>

<style scoped>
.gallery-item {
  position: relative;
  border-radius: 1.5rem;
  overflow: hidden;
  height: 20rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.gallery-item:hover {
  transform: scale(1.05);
  box-shadow: 0 20px 50px rgba(220, 38, 38, 0.3);
}

.gallery-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #DC2626, #FCD34D);
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
}

.gallery-item:hover .gallery-bg {
  transform: scale(1.1);
}

.gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
  padding: 2rem;
  transform: translateY(100%);
  transition: transform 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
  transform: translateY(0);
}
</style>
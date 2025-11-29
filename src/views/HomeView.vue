<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-section">
      <!-- Background Photo -->
      <div class="hero-photo"></div>

      <div class="hero-overlay"></div>

      <div class="hero-content">
        <div class="container mx-auto px-6">
          <!-- Logo -->
          <div class="hero-logo mx-auto">
            <img 
              src="@/assets/images/logo.png" 
              alt="Logo KARTADU" 
              class="w-full h-full object-contain"
            />
          </div>

          <!-- Title -->
          <h1 class="text-6xl md:text-7xl font-black mb-6 leading-tight" style="text-shadow: 0 5px 30px rgba(0, 0, 0, 0.5);">
            {{ siteData.organization.name }}
          </h1>
          <p class="text-xl md:text-2xl mb-10 opacity-95" style="text-shadow: 0 3px 15px rgba(0, 0, 0, 0.5);">
            {{ siteData.organization.fullName }} {{ siteData.organization.tagline }}
          </p>

          <!-- Buttons -->
          <div class="flex flex-wrap gap-4 justify-center">
            <router-link to="/tentang" class="btn-hero btn-primary">
              <i class="fas fa-info-circle mr-2"></i> Tentang Kami
            </router-link>
            <router-link to="/program" class="btn-hero btn-secondary">
              <i class="fas fa-rocket mr-2"></i> Program Kami
            </router-link>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="scroll-indicator text-white">
        <i class="fas fa-chevron-down text-3xl"></i>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Pencapaian Kami</h2>
          <p class="text-gray-600 text-lg">Dedikasi untuk kemajuan generasi muda</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="stat in siteData.stats" :key="stat.label" class="card text-center py-10">
            <div class="text-5xl mb-6">{{ stat.icon }}</div>
            <div class="text-4xl font-extrabold text-primary mb-2">{{ stat.value }}</div>
            <div class="text-lg text-gray-600 font-medium">{{ stat.label }}</div>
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
.hero-photo {
  background-image: url('@/assets/images/kartar.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
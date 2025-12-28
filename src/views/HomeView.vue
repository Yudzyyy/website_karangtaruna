<template>
  <div>
    <!-- HERO SECTION -->
    <section class="relative min-h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">

      <!-- Background Photo -->
      <div class="hero-photo absolute inset-0"></div>
      <div class="hero-overlay absolute inset-0"></div>

      <!-- Content -->
      <div class="relative z-10 w-full">
        <div class="container mx-auto px-6">

          <!-- Logo -->
          <div class="mx-auto w-28 h-28 md:w-48 md:h-48 mb-6">
            <img
              src="@/assets/images/logo.png"
              alt="Logo KARTADU"
              class="w-full h-full object-contain"
            />
          </div>

          <!-- Title -->
          <h1
            class="text-3xl md:text-6xl font-black mb-4 leading-tight"
            style="text-shadow: 0 5px 30px rgba(0,0,0,.5)"
          >
            {{ siteData.organization.name }}
          </h1>

          <!-- Subtitle -->
          <p
            class="text-base md:text-xl mb-8 opacity-95 max-w-xl mx-auto"
            style="text-shadow: 0 3px 15px rgba(0,0,0,.5)"
          >
            {{ siteData.organization.fullName }}
          </p>

          <!-- Buttons -->
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <router-link
              to="/tentang"
              class="px-5 py-3 md:px-8 md:py-4 rounded-xl font-semibold
                     text-sm md:text-base bg-primary text-white
                     hover:opacity-90 transition"
            >
              <i class="fas fa-info-circle mr-2"></i>
              Tentang Kami
            </router-link>

            <router-link
              to="/program"
              class="px-5 py-3 md:px-8 md:py-4 rounded-xl font-semibold
                     text-sm md:text-base bg-white text-primary
                     hover:bg-gray-100 transition"
            >
              <i class="fas fa-rocket mr-2"></i>
              Program Kami
            </router-link>
          </div>

        </div>
      </div>

      <!-- Scroll Indicator (desktop only) -->
      <div class="absolute bottom-6 text-white hidden md:block animate-bounce">
        <i class="fas fa-chevron-down text-2xl"></i>
      </div>
    </section>

    <!-- STATS SECTION -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-6">

        <div class="text-center mb-10">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Pencapaian Kami
          </h2>
          <p class="text-gray-600">
            Dedikasi untuk kemajuan generasi muda
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div
            v-for="stat in siteData.stats"
            :key="stat.label"
            class="bg-white rounded-2xl shadow p-6 text-center"
          >
            <div class="text-3xl md:text-5xl mb-4">
              {{ stat.icon }}
            </div>
            <div class="text-2xl md:text-4xl font-extrabold text-primary mb-1">
              {{ stat.value }}
            </div>
            <div class="text-sm md:text-base text-gray-600 font-medium">
              {{ stat.label }}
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
.hero-photo {
  background-image: url('@/assets/images/kartar.jpg');
  background-size: cover;
  background-position: center;
}

.hero-overlay {
  background: linear-gradient(
    to bottom,
    rgba(0,0,0,.6),
    rgba(0,0,0,.7)
  );
}
</style>

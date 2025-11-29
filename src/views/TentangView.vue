<template>
  <div class="pt-20 bg-white">
    <section class="py-20">
      <div class="container mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="section-title">Tentang {{ siteData.organization.name }}</h2>
          <p class="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Mengenal lebih dekat organisasi kepemudaan yang berkomitmen membangun masa depan
          </p>
        </div>

        <!-- Vision & Mission -->
        <div class="grid md:grid-cols-2 gap-8 mb-12">
          <!-- Vision -->
          <div class="card">
            <div class="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white text-3xl mb-6 shadow-lg">
              <i class="fas fa-bullseye"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Visi Kami</h3>
            <p class="text-gray-600 text-lg leading-relaxed">
              {{ siteData.about.vision }}
            </p>
          </div>

          <!-- Mission -->
          <div class="card">
            <div class="w-16 h-16 bg-gradient-to-br from-accent to-accent-light rounded-xl flex items-center justify-center text-primary text-3xl mb-6 shadow-lg">
              <i class="fas fa-rocket"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Misi Kami</h3>
            <ul class="text-gray-600 text-lg space-y-3">
              <li v-for="(mission, index) in siteData.about.mission" :key="index" class="flex items-start">
                <i class="fas fa-check-circle text-primary mt-1 mr-3 flex-shrink-0"></i>
                <span>{{ mission }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- History Timeline -->
        <div class="card">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">Sejarah Perjalanan</h3>
          <div class="border-l-4 border-accent ml-2 space-y-0">
            <div
              v-for="history in siteData.history"
              :key="history.year"
              class="timeline-item"
            >
              <div class="text-accent font-bold text-xl mb-2">{{ history.year }}</div>
              <h4 class="text-gray-900 font-semibold text-lg mb-2">{{ history.title }}</h4>
              <p class="text-gray-600">{{ history.description }}</p>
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

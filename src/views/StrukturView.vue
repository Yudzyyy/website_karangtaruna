<template>
  <div class="pt-20 bg-white">
    <section class="py-20">
      <div class="container mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="section-title">Struktur Organisasi</h2>
          <p class="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Tim solid yang berkomitmen melayani dan memajukan generasi muda
          </p>
        </div>

        <!-- Structure Grid -->
        <div class="grid md:grid-cols-4 gap-6">
          <div
            v-for="member in siteData.structure"
            :key="member.name"
            class="card text-center group"
          >
            <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-4xl group-hover:scale-110 transition-transform shadow-xl">
              <i :class="member.icon"></i>
            </div>
            <h3 class="text-lg font-bold text-gray-900 mb-2">{{ member.name }}</h3>
            <div class="inline-block px-4 py-2 bg-red-100 text-primary rounded-full text-sm font-semibold mb-3">
              {{ member.position }}
            </div>
            <p class="text-gray-600 text-sm italic">{{ member.quote }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { siteData } from '@/data/siteData'
</script>

<script setup>
import { MapPin, Navigation } from 'lucide-vue-next';
import { serviceAreas } from '~/data/content.js';
</script>

<template>
  <section class="py-12 sm:py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-base-100 border border-base-300 shadow-xs text-base-content text-xs font-bold uppercase tracking-wider mb-3">
          <MapPin class="size-3.5" /> Wilayah Operasional
        </div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content tracking-tight mb-4">
          {{ serviceAreas.title }}
        </h2>
        <p class="text-sm sm:text-base text-base-content/70 leading-relaxed">
          {{ serviceAreas.intro }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div 
          v-for="area in serviceAreas.areas" 
          :key="area.region"
          class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl"
        >
          <div class="card-body p-6">
            <div class="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <Navigation class="size-4.5" />
            </div>
            <h3 class="card-title text-base font-bold text-base-content mb-2">
              {{ area.region }}
            </h3>
            <p class="text-xs sm:text-sm text-base-content/70 leading-relaxed">
              {{ area.description }}
            </p>
          </div>
        </div>
      </div>

      <div class="p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center max-w-2xl mx-auto">
        <p class="text-sm font-medium text-base-content/80">
          {{ serviceAreas.closing }}
        </p>
      </div>
    </div>
  </section>
</template>

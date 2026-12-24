<script setup>
import { 
  Wrench, 
  ArrowRight, 
  CheckCircle2, 
  PhoneCall,
  Droplets,
  Gauge,
  Hammer,
  Wind,
  Flame
} from 'lucide-vue-next';
import { servicesCatalog } from '~/data/content.js';
import { createWaLink } from '~/configs/menus.js';
import WhyChooseUs from '~/components/WhyChooseUs.vue';

definePageMeta({
  layout: 'public',
});

useHead({
  title: 'Daftar Layanan Spesialis AC Yogyakarta · Lintang Teknik',
  meta: [
    {
      name: 'description',
      content: 'Katalog lengkap layanan spesialis perawatan dan perbaikan AC Lintang Teknik untuk rumah, kos, kantor, dan komersial di Jogja.',
    },
    { property: 'og:title', content: 'Daftar Layanan Spesialis AC Yogyakarta · Lintang Teknik' },
    { property: 'og:description', content: 'Katalog lengkap layanan spesialis perawatan dan perbaikan AC Lintang Teknik untuk rumah, kos, kantor, dan komersial di Jogja.' },
    { property: 'og:url', content: 'https://lintang-teknik.praktik.web.id/daftar-layanan' },
  ],
  link: [
    { rel: 'canonical', href: 'https://lintang-teknik.praktik.web.id/daftar-layanan' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Katalog Layanan Lintang Teknik',
        'description': 'Daftar layanan spesialis service, cuci, perbaikan, dan perawatan AC di Yogyakarta.',
        'url': 'https://lintang-teknik.praktik.web.id/daftar-layanan',
        'itemListElement': servicesCatalog.map((s, idx) => ({
          '@type': 'ListItem',
          'position': idx + 1,
          'item': {
            '@type': 'Service',
            'name': s.title,
            'description': s.shortDesc,
            'url': 'https://lintang-teknik.praktik.web.id/daftar-layanan/' + s.slug
          }
        }))
      })
    }
  ]
});

const serviceIcons = [Droplets, Gauge, Hammer, Wrench, Wind, Flame];
</script>

<template>
  <div class="space-y-16 sm:space-y-24 py-8 sm:py-16">
    <!-- Header Katalog (Gaya Lapang Versi Lama) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl space-y-4 text-left">
        <span class="text-xs font-bold uppercase tracking-wider text-primary">
          Katalog Layanan Lintang Teknik
        </span>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-tight">
          Layanan Spesialis AC untuk Rumah, Kantor, & Komersial
        </h1>
        <p class="text-base sm:text-lg text-base-content/80 leading-relaxed font-normal">
          Bersama tim teknisi yang ahli dan berpengalaman, kami siap menjamin AC Anda tetap bekerja optimal dan efisien sepanjang tahun di seluruh wilayah Yogyakarta.
        </p>
      </div>
    </section>

    <!-- Grid 6 Kartu Layanan -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(service, idx) in servicesCatalog" 
          :key="service.slug"
          class="group flex flex-col rounded-2xl bg-base-100 border border-base-200 overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-300"
        >
          <div class="w-full h-48 overflow-hidden bg-base-200 relative">
            <img 
              :src="service.image || '/images/jasa-cuci-ac-sleman-profesional.webp'" 
              :alt="service.imageAlt || service.title"
              class="w-full h-full object-cover bg-base-200 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
            <div>
              <h2 class="text-xl font-bold text-base-content group-hover:text-primary transition-colors mb-2">
                {{ service.title }}
              </h2>
              <p class="text-sm text-base-content/75 leading-relaxed">
                {{ service.shortDesc }}
              </p>
            </div>

            <ul class="space-y-2 pt-3 border-t border-base-200 text-xs text-base-content/80 font-medium">
              <li v-for="feat in service.features" :key="feat" class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" />
                <span>{{ feat }}</span>
              </li>
            </ul>

            <div class="pt-3 border-t border-base-200 flex items-center justify-between gap-3">
              <NuxtLink 
                :to="`/daftar-layanan/${service.slug}`"
                class="btn btn-ghost btn-sm text-xs font-bold gap-1 text-primary hover:bg-primary/10 rounded-xl"
              >
                Lihat Detail
                <ArrowRight class="size-3.5" />
              </NuxtLink>
              <a 
                :href="createWaLink(service.waMessage)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm rounded-xl font-bold text-xs gap-1.5 text-white"
              >
                <PhoneCall class="size-3.5" />
                Pesan WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mengapa Memilih Lintang Teknik -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <WhyChooseUs />
    </section>
  </div>
</template>

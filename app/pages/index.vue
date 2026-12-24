<script setup>
import { 
  Clock, 
  PhoneCall, 
  ArrowRight, 
  CheckCircle2, 
  Wrench, 
  ShieldCheck, 
  Zap,
  Sparkles
} from 'lucide-vue-next';
import { 
  heroContent, 
  homeAdvantages, 
  servicesCatalog, 
  supportedBrands 
} from '~/data/content.js';
import { createWaLink } from '~/configs/menus.js';
import PhotoJob from '~/components/PhotoJob.vue';
import RatingMap from '~/components/RatingMap.vue';
import WhyChooseUs from '~/components/WhyChooseUs.vue';
import ServiceArea from '~/components/ServiceArea.vue';
import articlesData from '~/data/articles.json';
import { BookOpen } from 'lucide-vue-next';

definePageMeta({
  layout: 'public',
});

useHead({
  title: 'Jasa Service AC Panggilan Bergaransi Jogja',
  meta: [
    {
      name: 'description',
      content: 'Lintang Teknik hadir sebagai penyedia layanan AC panggilan yang dapat diandalkan untuk area Yogyakarta, Sleman, dan Bantul dengan mengutamakan kualitas kerja serta ketepatan jadwal.',
    },
    { property: 'og:title', content: 'Lintang Teknik - Jasa Perawatan AC Ahli dan Bergaransi di Jogja' },
    { property: 'og:description', content: 'Jasa service, cuci, perbaikan, bongkar pasang, dan isi freon AC panggilan bergaransi untuk wilayah Yogyakarta, Sleman, dan Bantul.' },
    { property: 'og:url', content: 'https://lintang-teknik.praktik.web.id/' },
    { property: 'og:image', content: 'https://lintang-teknik.praktik.web.id/images/isi-ulang-freon-ac-jogja.webp' },
  ],
  link: [
    { rel: 'canonical', href: 'https://lintang-teknik.praktik.web.id/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HVACBusiness',
        'name': 'Lintang Teknik',
        'image': 'https://lintang-teknik.praktik.web.id/images/jasa-cuci-ac-sleman-profesional.webp',
        '@id': 'https://lintang-teknik.praktik.web.id/#business',
        'url': 'https://lintang-teknik.praktik.web.id/',
        'telephone': '+62-897-5086-437',
        'priceRange': 'Rp 50.000 - Rp 350.000',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Yogyakarta',
          'addressRegion': 'Daerah Istimewa Yogyakarta',
          'addressCountry': 'ID'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': -7.797068,
          'longitude': 110.370529
        },
        'openingHoursSpecification': {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': [
            'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
          ],
          'opens': '08:00',
          'closes': '16:00'
        },
        'areaServed': [
          { '@type': 'City', 'name': 'Yogyakarta' },
          { '@type': 'AdministrativeArea', 'name': 'Sleman' },
          { '@type': 'AdministrativeArea', 'name': 'Bantul' }
        ],
        'sameAs': [
          'https://wa.me/628975086437',
          'https://maps.app.goo.gl/onBC6qx9TXia2Znp6'
        ]
      })
    }
  ]
});

// Icon mapping untuk 6 layanan pintasan cepat (ikon WebP jika ada, atau fallback)
const quickServiceIcons = [
  '/images/icon-cuci-ac-rutin.webp',
  '/images/icon-cuci-ac-rutin.webp',
  '/images/icon-service-ac-rusak.webp',
  '/images/icon-isi-freon-ac.webp',
  '/images/icon-isi-freon-ac.webp',
  '/images/icon-service-ac-rusak.webp'
];

// 3 Artikel edukasi terbaru untuk memperkuat internal linking spider
const latestArticles = (articlesData || []).slice(0, 3);
</script>

<template>
  <div class="space-y-20 sm:space-y-28 py-8 sm:py-16">
    <!-- SECTION 1: HERO SECTION (Gaya Versi Lama: Split Kiri Teks + Kanan Foto Tegak) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
        <!-- Kiri: Narasi & CTA -->
        <div class="w-full lg:w-3/5 space-y-6 text-left">
          <!-- Waktu Operasional -->
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-base-100 border border-base-300 shadow-sm text-base-content font-bold text-xs sm:text-sm">
            <Clock class="size-4 text-primary shrink-0" />
            <span>{{ heroContent.operationalHours }}</span>
          </div>

          <!-- SATU H1 per halaman — Keyword Utama -->
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-[1.15]">
            {{ heroContent.title }}
          </h1>

          <!-- Deskripsi Paragraf -->
          <div class="space-y-3 text-base sm:text-lg text-base-content/80 leading-relaxed font-normal">
            <p v-for="(p, idx) in heroContent.paragraphs" :key="idx">
              {{ p }}
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="pt-4 flex flex-wrap items-center gap-4">
            <a 
              :href="createWaLink(heroContent.ctaWaMessage)" 
              target="_blank" 
              rel="noopener noreferrer"
              class="btn btn-primary btn-md sm:btn-lg rounded-xl px-8 gap-3 font-bold text-white shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
            >
              <PhoneCall class="size-5" />
              {{ heroContent.ctaText }}
            </a>
            <NuxtLink 
              to="/daftar-layanan" 
              class="btn btn-ghost border border-base-300 btn-md sm:btn-lg rounded-xl px-6 gap-2 font-semibold hover:bg-base-200"
            >
              Daftar Layanan
              <ArrowRight class="size-4" />
            </NuxtLink>
          </div>
        </div>

        <!-- Kanan: Foto Profil Teknisi Lapangan -->
        <div class="w-full lg:w-2/5 flex justify-center">
          <div class="relative group">
            <div class="absolute -inset-2 bg-primary/20 rounded-3xl blur-xl group-hover:bg-primary/30 transition-all"></div>
            <img 
              src="/images/isi-ulang-freon-ac-jogja.webp" 
              alt="Teknisi Lintang Teknik sedang melakukan pengisian freon AC di Yogyakarta"
              class="relative rounded-2xl object-cover shadow-2xl w-full max-w-[360px] sm:max-w-[400px] h-[440px] sm:h-[480px] border border-base-200"
              width="400" 
              height="480" 
              loading="eager" 
              fetchpriority="high" 
            />
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: DAFTAR LAYANAN ICON (6 Pintasan Icon Versi Lama) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        <NuxtLink 
          v-for="(service, idx) in servicesCatalog" 
          :key="service.slug"
          :to="`/daftar-layanan/${service.slug}`"
          class="group p-6 rounded-2xl bg-base-100 border border-base-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center justify-between min-h-[220px]"
        >
          <div class="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center p-3 group-hover:bg-primary/20 transition-colors">
            <img 
              :src="quickServiceIcons[idx] || '/images/icon-cuci-ac-rutin.webp'" 
              :alt="service.title"
              class="w-10 h-10 object-contain transition-transform group-hover:scale-110"
              width="40"
              height="40"
              loading="lazy"
            />
          </div>

          <h2 class="text-sm font-bold text-base-content group-hover:text-primary transition-colors leading-snug">
            {{ service.title }}
          </h2>

          <span class="text-xs font-bold text-primary tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            DETAIL <ArrowRight class="size-3" />
          </span>
        </NuxtLink>
      </div>
    </section>

    <!-- SECTION 3: KEUNGGULAN KAMI (Layout Split Versi Lama: Kiri Judul, Kanan Grid Card) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        <!-- Kiri: Judul & Narasi -->
        <div class="w-full lg:w-1/3 space-y-4">
          <span class="text-xs font-bold uppercase tracking-wider text-primary">
            {{ homeAdvantages.tagline }}
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-base-content tracking-tight leading-tight">
            {{ homeAdvantages.title }}
          </h2>
          <p class="text-base text-base-content/80 leading-relaxed font-normal">
            {{ homeAdvantages.intro }}
          </p>
        </div>

        <!-- Kanan: Grid 3 Keunggulan (Kejujuran, Tepat Waktu, Kualitas) -->
        <div class="w-full lg:w-2/3">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div 
              v-for="(item, idx) in homeAdvantages.items" 
              :key="item.title"
              class="p-6 rounded-2xl bg-base-100 border border-base-200/80 shadow-sm hover:shadow-md hover:border-primary/40 transition-all space-y-3"
            >
              <div class="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md shadow-primary/20">
                <CheckCircle2 class="size-5" />
              </div>
              <h3 class="text-lg font-bold text-base-content">{{ item.title }}</h3>
              <p class="text-xs sm:text-sm text-base-content/70 leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: LAYANAN SPESIALIS AC (Detail 6 Layanan dengan Gambar & Tombol Pesan Langsung) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div class="max-w-2xl space-y-3">
          <span class="text-xs font-bold uppercase tracking-wider text-primary">
            Pilihan Layanan
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-base-content tracking-tight leading-tight">
            Layanan Spesialis AC untuk Rumah, Apartemen, & Perkantoran
          </h2>
          <p class="text-base text-base-content/80 leading-relaxed font-normal">
            Bersama tim teknisi yang ahli dan jujur, kami siap menjamin AC Anda tetap dingin optimal dan hemat energi sepanjang tahun.
          </p>
        </div>
        <div class="shrink-0">
          <a 
            :href="createWaLink(heroContent.ctaWaMessage)" 
            target="_blank" 
            rel="noopener noreferrer"
            class="btn btn-primary btn-md rounded-xl gap-2 font-bold text-white shadow-md shadow-primary/20 hover:scale-[1.02] transition-all"
          >
            <PhoneCall class="size-4" />
            Konsultasi Gratis
          </a>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="service in servicesCatalog" 
          :key="service.slug"
          class="group flex flex-col rounded-2xl bg-base-100 border border-base-200 overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-300"
        >
          <!-- Gambar Layanan -->
          <div class="w-full h-48 overflow-hidden bg-base-200 relative">
            <img 
              :src="service.image || '/images/jasa-cuci-ac-sleman-profesional.webp'" 
              :alt="service.imageAlt || service.title"
              class="w-full h-full object-cover bg-base-200 transition-transform duration-500 group-hover:scale-105"
              loading="lazy" 
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          <!-- Body Layanan -->
          <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <h3 class="font-bold text-xl text-base-content group-hover:text-primary transition-colors mb-2">
                {{ service.catalogTitle }}
              </h3>
              <p class="text-sm text-base-content/75 leading-relaxed">
                {{ service.shortDesc }}
              </p>
            </div>

            <div class="space-y-3 pt-3 border-t border-base-200">
              <NuxtLink 
                :to="`/daftar-layanan/${service.slug}`"
                class="text-xs font-semibold text-base-content/70 hover:text-primary transition-colors flex items-center justify-between"
              >
                <span>Baca Info Teknis Lengkap</span>
                <ArrowRight class="size-3.5" />
              </NuxtLink>

              <a 
                :href="createWaLink(service.catalogWaMessage)" 
                target="_blank" 
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm w-full rounded-xl font-bold text-white shadow-sm"
              >
                Pesan Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: FOTO KEGIATAN & HASIL KERJA (Carousel PhotoJob) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PhotoJob />
    </section>

    <!-- SECTION 6: MEREK AC YANG DILAYANI (Layout Split Versi Lama: Kiri Info, Kanan Logo Merek) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        <!-- Kiri: Narasi Dukungan Merk -->
        <div class="w-full lg:w-1/3 space-y-4">
          <span class="text-xs font-bold uppercase tracking-wider text-primary">
            {{ supportedBrands.tagline }}
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-base-content tracking-tight leading-tight">
            {{ supportedBrands.title }}
          </h2>
          <p class="text-base text-base-content/80 leading-relaxed font-normal">
            {{ supportedBrands.intro }}
          </p>
        </div>

        <!-- Kanan: Grid Nama Merek (Text Only) -->
        <div class="w-full lg:w-2/3">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div 
              v-for="brand in supportedBrands.brands" 
              :key="brand"
              class="p-5 rounded-2xl bg-base-100 border border-base-200/80 shadow-sm flex items-center justify-center text-center hover:border-brand-orange hover:shadow-md transition-all group cursor-default"
            >
              <span class="text-base font-extrabold text-base-content tracking-wide group-hover:text-brand-orange transition-colors">
                {{ brand }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 7: KEUNGGULAN & STANDAR KUALITAS (WhyChooseUs) -->
    <WhyChooseUs />

    <!-- SECTION 8: JANGKAUAN WILAYAH LAYANAN PANGGILAN (ServiceArea) -->
    <ServiceArea />

    <!-- SECTION 9: ARTIKEL EDUKASI & PANDUAN AC TERBARU (Internal Linking Spider) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-base-100 border border-base-300 shadow-xs text-base-content text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen class="size-3.5 text-primary" /> Panduan & Edukasi
          </div>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content tracking-tight">
            Tips Perawatan & Seputar AC Rumah
          </h2>
          <p class="text-sm sm:text-base text-base-content/70 mt-2">
            Panduan teknis Lintang Teknik untuk menjaga AC tetap dingin optimal, hemat daya, dan awet.
          </p>
        </div>
        <NuxtLink 
          to="/artikel" 
          class="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors shrink-0 group"
        >
          Lihat Semua Artikel 
          <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NuxtLink 
          v-for="art in latestArticles" 
          :key="art.slug"
          :to="`/artikel/${art.slug}`"
          class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl hover:border-primary/40 hover:shadow-md transition-all overflow-hidden flex flex-col group"
        >
          <figure v-if="art.image && art.image.src" class="aspect-[16/10] w-full overflow-hidden bg-base-200">
            <img 
              :src="art.image.src" 
              :alt="art.image.alt || art.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </figure>
          <div class="card-body p-5 sm:p-6 flex-1 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex items-center gap-2 text-xs text-base-content/60 font-medium">
                <span class="badge badge-sm badge-outline font-bold text-primary">{{ art.category || "AC" }}</span>
                <span>•</span>
                <span>{{ art.date }}</span>
              </div>
              <h3 class="text-base sm:text-lg font-bold text-base-content group-hover:text-primary transition-colors line-clamp-2">
                {{ art.title }}
              </h3>
              <p class="text-xs sm:text-sm text-base-content/70 line-clamp-2 leading-relaxed">
                {{ art.description }}
              </p>
            </div>
            <div class="pt-4 mt-auto border-t border-base-200/60 flex items-center justify-between text-xs font-bold text-primary">
              <span>Baca Selengkapnya</span>
              <ArrowRight class="size-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- SECTION 10: RATING & ULASAN GOOGLE MAPS (Carousel RatingMap) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RatingMap />
    </section>
  </div>
</template>

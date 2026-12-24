<script setup>
import { 
  CheckCircle2, 
  Target, 
  Compass, 
  PhoneCall, 
  ShieldCheck, 
  Clock, 
  MapPin 
} from 'lucide-vue-next';
import { companyProfile } from '~/data/content.js';
import { createWaLink, contactInfo } from '~/configs/menus.js';
import PhotoJob from '~/components/PhotoJob.vue';
import WhyChooseUs from '~/components/WhyChooseUs.vue';

definePageMeta({
  layout: 'public',
});

useHead({
  title: 'Profil Perusahaan | Lintang Teknik AC Jogja',
  meta: [
    { name: 'description', content: 'Kenali Lintang Teknik, penyedia layanan service dan perawatan AC panggilan profesional di Yogyakarta, Sleman, dan Bantul yang mengedepankan prinsip kejujuran.' },
    { property: 'og:title', content: 'Profil Perusahaan - Lintang Teknik AC Jogja' },
    { property: 'og:description', content: 'Penyedia layanan AC panggilan terpercaya di Yogyakarta dengan komitmen kejujuran teknisi dan jaminan garansi pengerjaan.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://lintang-teknik.praktik.web.id/profil' }
  ],
  script: [
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Profil Lintang Teknik', url: 'https://lintang-teknik.praktik.web.id/profil', about: { '@type': 'Organization', name: 'Lintang Teknik', url: 'https://lintang-teknik.praktik.web.id/' } }) },
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://lintang-teknik.praktik.web.id/' }, { '@type': 'ListItem', position: 2, name: 'Profil', item: 'https://lintang-teknik.praktik.web.id/profil' } ] }) }
  ]
});
</script>

<template>
  <div class="space-y-20 sm:space-y-28 py-8 sm:py-16">
    <!-- Profil Hero (Split Kiri Teks + Kanan Gambar) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
        <div class="w-full lg:w-3/5 space-y-6 text-left">
          <span class="text-xs font-bold uppercase tracking-wider text-primary">
            {{ companyProfile.category }}
          </span>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-tight">
            {{ companyProfile.title }}
          </h1>

          <div class="space-y-4 text-base sm:text-lg text-base-content/80 leading-relaxed">
            <p v-for="(p, idx) in companyProfile.paragraphs" :key="idx">
              {{ p }}
            </p>
          </div>

          <div class="pt-4 flex flex-wrap items-center gap-4">
            <a 
              :href="createWaLink()" 
              target="_blank" 
              rel="noopener noreferrer"
              class="btn btn-primary btn-md rounded-xl gap-2.5 font-bold text-white shadow-md shadow-primary/20 hover:scale-[1.02] transition-all"
            >
              <PhoneCall class="size-4.5" />
              Hubungi Tim Kami
            </a>
          </div>
        </div>

        <div class="w-full lg:w-2/5 flex justify-center">
          <div class="relative group">
            <div class="absolute -inset-2 bg-primary/20 rounded-3xl blur-xl group-hover:bg-primary/30 transition-all"></div>
            <img 
              src="/images/jasa-cuci-ac-sleman-profesional.webp" 
              alt="Teknisi profesional Lintang Teknik Yogyakarta"
              class="relative rounded-2xl object-cover shadow-2xl w-full max-w-[360px] sm:max-w-[400px] h-[440px] sm:h-[480px] border border-base-200"
              width="400" 
              height="480" 
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Carousel Foto Kegiatan -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PhotoJob />
    </section>

    <!-- 5 Keunggulan Mengapa Memilih Kami -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <WhyChooseUs />
    </section>

    <!-- Visi & Misi Kami (Tampilan Terpusat Elegan) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto text-center space-y-8 p-8 sm:p-12 rounded-3xl bg-base-100 border border-base-200 shadow-sm">
        <h2 class="text-2xl sm:text-3xl font-black text-base-content tracking-tight">
          {{ companyProfile.visionTitle }}
        </h2>

        <div class="space-y-6 text-base sm:text-lg text-base-content/80 leading-relaxed text-center">
          <div class="p-6 rounded-2xl bg-base-200/60 border border-base-300/60 space-y-2">
            <span class="text-xs font-bold uppercase tracking-wider text-primary block">Visi Kami</span>
            <p class="font-medium text-base-content">
              {{ companyProfile.vision }}
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-base-200/60 border border-base-300/60 space-y-2">
            <span class="text-xs font-bold uppercase tracking-wider text-primary block">Misi Kami</span>
            <p class="font-medium text-base-content">
              {{ companyProfile.mission }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

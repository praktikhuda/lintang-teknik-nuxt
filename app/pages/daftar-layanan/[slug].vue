<script setup>
import { 
  PhoneCall, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Wrench, 
  Clock
} from 'lucide-vue-next';
import { servicesCatalog, serviceDetails } from '~/data/content.js';
import { createWaLink, contactInfo } from '~/configs/menus.js';
import WhyChooseUs from '~/components/WhyChooseUs.vue';
import DiagnosisProcedure from '~/components/DiagnosisProcedure.vue';
import ServiceArea from '~/components/ServiceArea.vue';
import ServiceDetail from '~/components/ServiceDetail.vue';

definePageMeta({
  layout: 'public',
});

const route = useRoute();
const slug = computed(() => route.params.slug);

const service = computed(() => {
  return servicesCatalog.find((s) => s.slug === slug.value) || servicesCatalog[0];
});

useHead({
  title: () => service.value.detailTitle,
  meta: [
    {
      name: 'description',
      content: () => service.value.fullDesc,
    },
    {
      property: 'og:title',
      content: () => `${service.value.detailTitle} · Lintang Teknik`,
    },
    {
      property: 'og:description',
      content: () => service.value.fullDesc,
    },
    {
      property: 'og:url',
      content: () => `https://lintang-teknik.praktik.web.id/daftar-layanan/${service.value.slug}`,
    },
    {
      property: 'og:image',
      content: () => service.value.image 
        ? `https://lintang-teknik.praktik.web.id${service.value.image}` 
        : 'https://lintang-teknik.praktik.web.id/images/jasa-cuci-ac-sleman-profesional.webp',
    },
  ],
  link: [
    {
      rel: 'canonical',
      href: () => `https://lintang-teknik.praktik.web.id/daftar-layanan/${service.value.slug}`,
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: computed(() => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        'name': service.value.detailTitle,
        'description': service.value.fullDesc,
        'serviceType': 'Perawatan dan Perbaikan AC',
        'provider': {
          '@type': 'HVACBusiness',
          'name': 'Lintang Teknik',
          'telephone': '+62-897-5086-437',
          'url': 'https://lintang-teknik.praktik.web.id/'
        },
        'areaServed': [
          { '@type': 'City', 'name': 'Yogyakarta' },
          { '@type': 'AdministrativeArea', 'name': 'Sleman' },
          { '@type': 'AdministrativeArea', 'name': 'Bantul' }
        ],
        'offers': {
          '@type': 'Offer',
          'availability': 'https://schema.org/InStock',
          'priceCurrency': 'IDR',
          'url': `https://lintang-teknik.praktik.web.id/daftar-layanan/${service.value.slug}`
        }
      }))
    },
    {
      type: 'application/ld+json',
      children: computed(() => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': (serviceDetails[service.value.slug]?.faqs || []).map((f) => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a }
        }))
      }))
    }
  ]
});
</script>

<template>
  <div class="space-y-16 sm:space-y-24 py-8 sm:py-16">
    <!-- Breadcrumb Visual Versi Lama -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-6 text-sm text-base-content/60">
        <ol class="flex items-center gap-2 flex-wrap font-medium">
          <li><NuxtLink to="/" class="hover:text-primary transition-colors">Beranda</NuxtLink></li>
          <li aria-hidden="true">/</li>
          <li><NuxtLink to="/daftar-layanan" class="hover:text-primary transition-colors">Daftar Layanan</NuxtLink></li>
          <li aria-hidden="true">/</li>
          <li class="text-primary font-bold">{{ service.detailTitle }}</li>
        </ol>
      </nav>

      <!-- Split Hero Layanan (Versi Lama) -->
      <div class="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16">
        <div class="w-full lg:w-3/5 space-y-6 text-left">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-base-100 border border-base-300 shadow-xs text-base-content text-xs font-bold uppercase tracking-wider">
            <Wrench class="size-3.5" /> Layanan Spesialis AC
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-tight">
            {{ service.detailTitle }}
          </h1>

          <p class="text-base sm:text-lg text-base-content/80 leading-relaxed font-normal">
            {{ service.fullDesc }}
          </p>

          <!-- Tag Fitur Versi Lama (Badge Orange) -->
          <div class="flex flex-wrap gap-2.5 pt-2" aria-label="Fitur layanan">
            <span
              v-for="d in service.features"
              :key="d"
              class="bg-base-100 text-base-content border border-base-300 shadow-xs px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5"
            >
              <CheckCircle2 class="size-4" /> {{ d }}
            </span>
          </div>

          <div class="pt-4 flex flex-wrap items-center gap-4">
            <a
              :href="createWaLink(service.waMessage)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-md rounded-xl px-8 gap-2.5 font-bold text-white shadow-md shadow-primary/20 hover:scale-[1.02] transition-all"
            >
              <PhoneCall class="size-4.5" />
              Pesan Sekarang
            </a>
            <div class="flex items-center gap-2 text-xs font-medium text-base-content/60">
              <ShieldCheck class="size-4 text-primary" />
              <span>Garansi resmi pengerjaan</span>
            </div>
          </div>
        </div>

        <div class="w-full lg:w-2/5 flex justify-center">
          <div class="relative group">
            <div class="absolute -inset-2 bg-primary/20 rounded-3xl blur-xl group-hover:bg-primary/30 transition-all"></div>
            <img 
              :src="service.image || '/images/jasa-cuci-ac-sleman-profesional.webp'" 
              :alt="service.imageAlt || service.detailTitle"
              class="relative rounded-2xl object-cover shadow-2xl w-full max-w-[380px] sm:max-w-[420px] h-[360px] sm:h-[400px] border border-base-200 bg-base-200"
              width="420" 
              height="400" 
              loading="eager"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Konten Detail Unik per Layanan -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ServiceDetail :slug="service.slug" />
    </section>

    <!-- Bagian Keunggulan -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <WhyChooseUs />
    </section>

    <!-- Bagian Prosedur Diagnosa -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <DiagnosisProcedure />
    </section>

    <!-- Bagian Cakupan Wilayah Pelayanan -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ServiceArea />
    </section>
  </div>
</template>

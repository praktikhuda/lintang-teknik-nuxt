<script setup>
import { ref, computed } from 'vue';
import {
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
  Tag,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  AlertCircle
} from 'lucide-vue-next';
import productsData from '~/data/products.json';
import { createWaLink, contactInfo } from '~/configs/menus.js';

definePageMeta({
  layout: 'public',
});

const SITE = 'https://lintang-teknik.praktik.web.id';
const route = useRoute();
const product = productsData.find((p) => p.slug === route.params.slug);

if (!product) {
  throw createError({ statusCode: 404, statusMessage: 'Produk tidak ditemukan', fatal: true });
}

const activeImageIndex = ref(0);
const images = computed(() => product.images || []);
const activeImage = computed(() => images.value[activeImageIndex.value] || '/images/jasa-cuci-ac-sleman-profesional.webp');

const formatRupiah = (val) => {
  if (typeof val !== 'number') return 'Rp 0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val);
};

const waUrl = computed(() => {
  const msg = product.waMessage || `Halo Lintang Teknik, saya tertarik dengan ${product.nama} (${formatRupiah(product.harga)}). Apakah unit masih tersedia?`;
  return createWaLink(msg);
});

const pageTitle = `${product.nama} · Lintang Teknik`;
const pageDesc = product.deskripsi || `${product.nama} berkualitas dan bergaransi dari Lintang Teknik Yogyakarta.`;
const canonicalUrl = `${SITE}/produk/${product.slug}`;
const shareText = computed(() => `Cek unit ${product.nama} (${formatRupiah(product.harga)}) di Lintang Teknik:`);

const shareImage = computed(() => {
  const first = images.value[0];
  if (!first) return `${SITE}/images/jasa-cuci-ac-sleman-profesional.webp`;
  return first.startsWith('http') ? first : `${SITE}${first}`;
});

useHead({
  title: pageTitle,
  meta: [
    { name: 'description', content: pageDesc },
    { property: 'og:type', content: 'product' },
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDesc },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:image', content: shareImage.value },
    { property: 'og:image:secure_url', content: shareImage.value },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDesc },
    { name: 'twitter:image', content: shareImage.value },
  ],
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.nama,
        image: product.images || [],
        description: product.deskripsi,
        offers: {
          '@type': 'Offer',
          price: product.harga,
          priceCurrency: 'IDR',
          availability: product.status === 'tersedia' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
          url: canonicalUrl,
        },
      }),
    },
  ],
});
</script>

<template>
  <div class="space-y-6 sm:space-y-8 py-6 sm:py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb / Back Navigation -->
      <div class="mb-4 sm:mb-6 flex items-center justify-between gap-3">
        <NuxtLink
          to="/produk"
          class="btn btn-ghost btn-sm text-xs font-bold gap-1.5 sm:gap-2 text-base-content/70 hover:text-primary rounded-xl px-2.5 sm:px-3 shrink-0"
        >
          <ArrowLeft class="size-4 shrink-0" />
          <span>Kembali ke Katalog</span>
        </NuxtLink>

        <ShareButton
          :title="product.nama"
          :text="shareText"
          :url="canonicalUrl"
          label="Bagikan"
          size="sm"
          variant="ghost"
        />
      </div>

      <!-- Main Layout: 2 Columns (Gallery Left, Info Right) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <!-- Column 1: Image Gallery (Lg: 7 cols) -->
        <div class="lg:col-span-7 space-y-3 sm:space-y-4">
          <!-- Main Display -->
          <div class="relative aspect-[4/3] bg-base-200 rounded-2xl sm:rounded-3xl overflow-hidden border border-base-200/80 shadow-sm">
            <img
              :src="activeImage"
              :alt="product.nama"
              loading="eager"
              fetchpriority="high"
              class="w-full h-full object-cover bg-base-200 transition-all duration-300"
              :class="product.status === 'terjual' ? 'grayscale opacity-75' : ''"
            />

            <!-- Sold Overlay Badge -->
            <div
              v-if="product.status === 'terjual'"
              class="absolute inset-0 bg-base-300/40 backdrop-blur-[2px] flex items-center justify-center p-4 text-center"
            >
              <div class="bg-error text-white font-black text-lg sm:text-2xl px-5 py-2 rounded-2xl shadow-lg uppercase tracking-wider">
                Unit Sudah Terjual
              </div>
            </div>

            <!-- Image counter badge -->
            <div v-if="images.length > 1" class="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
              <span class="badge badge-neutral/80 backdrop-blur-sm text-xs font-bold">
                Foto {{ activeImageIndex + 1 }} dari {{ images.length }}
              </span>
            </div>
          </div>

          <!-- Thumbnail Strip with Smooth Scroll & Visual Indicator -->
          <div
            v-if="images.length > 1"
            class="flex gap-2.5 sm:gap-3 overflow-x-auto pb-2 pt-1 px-1 -mx-1 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              v-for="(img, idx) in images"
              :key="idx"
              type="button"
              class="relative size-16 sm:size-20 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer snap-start focus:outline-none"
              :class="activeImageIndex === idx ? 'border-primary shadow-sm ring-2 ring-primary/30' : 'border-base-200 opacity-60 hover:opacity-100'"
              @click="activeImageIndex = idx"
            >
              <img :src="img" :alt="`${product.nama} foto ${idx + 1}`" width="80" height="80" loading="lazy" class="w-full h-full object-cover bg-base-200" />
            </button>
          </div>
        </div>

        <!-- Column 2: Product Info & Order CTA (Lg: 5 cols) -->
        <div class="lg:col-span-5 space-y-6">
          <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 space-y-5 sm:space-y-6">
            <!-- Badges: Status, Kategori & Kondisi -->
            <div class="flex flex-wrap items-center gap-2">
              <span
                v-if="product.status === 'terjual'"
                class="badge badge-error font-bold text-white text-xs shadow-xs"
              >
                TERJUAL / SOLD OUT
              </span>
              <span
                v-else
                class="badge badge-success font-bold text-white text-xs shadow-xs"
              >
                UNIT TERSEDIA
              </span>
              <span class="badge badge-primary badge-soft text-xs font-bold uppercase">
                {{ product.kategori || 'AC Bekas' }}
              </span>
              <span v-if="product.kondisi" class="badge badge-ghost text-xs font-medium">
                {{ product.kondisi }}
              </span>
            </div>

            <!-- Title & Price -->
            <div class="space-y-1.5 sm:space-y-2">
              <h1 class="text-xl sm:text-2xl lg:text-3xl font-black text-base-content leading-tight">
                {{ product.nama }}
              </h1>
              <p class="text-2xl sm:text-3xl font-black text-primary">
                {{ formatRupiah(product.harga) }}
              </p>
            </div>

            <!-- Guarantee & Condition Badges -->
            <div class="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              <div class="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-base-200/60 border border-base-200 flex items-center gap-2 sm:gap-2.5 min-w-0">
                <ShieldCheck class="size-4.5 sm:size-5 text-success shrink-0" />
                <div class="text-[11px] sm:text-xs min-w-0">
                  <p class="font-bold text-base-content truncate">Garansi Resmi</p>
                  <p class="text-base-content/60 truncate">{{ product.garansi || '1 Bulan Unit' }}</p>
                </div>
              </div>
              <div class="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-base-200/60 border border-base-200 flex items-center gap-2 sm:gap-2.5 min-w-0">
                <Tag class="size-4.5 sm:size-5 text-primary shrink-0" />
                <div class="text-[11px] sm:text-xs min-w-0">
                  <p class="font-bold text-base-content truncate">Kondisi</p>
                  <p class="text-base-content/60 truncate">{{ product.kondisi || 'Siap Pasang' }}</p>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="space-y-2 border-t border-base-200 pt-5">
              <h3 class="text-sm font-bold text-base-content uppercase tracking-wider">
                Deskripsi Unit
              </h3>
              <p class="text-sm text-base-content/80 leading-relaxed whitespace-pre-line">
                {{ product.deskripsi }}
              </p>
            </div>

            <!-- Specifications -->
            <div v-if="product.spesifikasi && product.spesifikasi.length > 0" class="space-y-3 border-t border-base-200 pt-5">
              <h3 class="text-sm font-bold text-base-content uppercase tracking-wider">
                Kelengkapan & Spesifikasi
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="(spec, sIdx) in product.spesifikasi"
                  :key="sIdx"
                  class="flex items-start gap-2.5 text-xs sm:text-sm text-base-content/80"
                >
                  <CheckCircle2 class="size-4 text-primary shrink-0 mt-0.5" />
                  <span>{{ spec }}</span>
                </li>
              </ul>
            </div>

            <!-- Order / CTA Action -->
            <div class="border-t border-base-200 pt-6 space-y-3">
              <div v-if="product.status === 'tersedia'" class="space-y-3">
                <a
                  :href="waUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary btn-block rounded-2xl text-base font-bold shadow-sm gap-2"
                >
                  <MessageCircle class="size-5" />
                  Pesan via WhatsApp
                </a>
                <ShareButton
                  :title="product.nama"
                  :text="shareText"
                  :url="canonicalUrl"
                  label="Bagikan Unit Ini"
                  size="md"
                  variant="outline"
                  block
                />
                <p class="text-xs text-center text-base-content/60">
                  Konsultasikan jadwal pasang & pengiriman langsung dengan teknisi kami.
                </p>
              </div>

              <div v-else class="space-y-3">
                <div class="p-4 rounded-2xl bg-error/10 border border-error/20 flex items-start gap-3">
                  <AlertCircle class="size-5 text-error shrink-0 mt-0.5" />
                  <div class="text-xs">
                    <p class="font-bold text-error">Unit Ini Telah Terjual</p>
                    <p class="text-base-content/70 mt-0.5">
                      Stok untuk unit ini sudah laku. Kamu dapat mengecek ketersediaan unit serupa lainnya.
                    </p>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <NuxtLink
                    to="/produk"
                    class="btn btn-outline rounded-2xl text-sm font-bold gap-2"
                  >
                    <ShoppingBag class="size-4" />
                    Lihat Unit Lain
                  </NuxtLink>
                  <ShareButton
                    :title="product.nama"
                    :text="shareText"
                    :url="canonicalUrl"
                    label="Bagikan Info"
                    size="md"
                    variant="outline"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

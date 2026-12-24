<script setup>
import { ref, computed } from 'vue';
import { ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-vue-next';
import productsData from '~/data/products.json';

definePageMeta({
  layout: 'public',
});

const SITE = 'https://lintang-teknik.praktik.web.id';
const products = ref(productsData || []);
const selectedCategory = ref('Semua');

const categories = computed(() => {
  const cats = ['Semua'];
  products.value.forEach((p) => {
    if (p.kategori && !cats.includes(p.kategori)) {
      cats.push(p.kategori);
    }
  });
  return cats;
});

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'Semua') {
    return products.value;
  }
  return products.value.filter((p) => p.kategori === selectedCategory.value);
});

const formatRupiah = (val) => {
  if (typeof val !== 'number') return 'Rp 0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val);
};

const pageDesc = 'Katalog unit AC bekas berkualitas, bergaransi, dan sparepart AC siap pasang di Yogyakarta dari Lintang Teknik.';

useHead({
  title: 'Katalog AC Bekas & Sparepart Bergaransi',
  meta: [
    { name: 'description', content: pageDesc },
    { property: 'og:title', content: 'Katalog AC Bekas & Sparepart Bergaransi · Lintang Teknik' },
    { property: 'og:description', content: pageDesc },
    { property: 'og:url', content: `${SITE}/produk` },
  ],
  link: [{ rel: 'canonical', href: `${SITE}/produk` }],
  script: [
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Katalog AC Bekas & Sparepart Bergaransi', url: `${SITE}/produk`, isPartOf: { '@type': 'WebSite', name: 'Lintang Teknik', url: `${SITE}/` } }) },
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Produk', item: `${SITE}/produk` } ] }) }
  ]
});
</script>

<template>
  <div class="space-y-10 py-8 sm:py-12">
    <!-- Header Katalog (Gaya Lapang Konsisten) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl space-y-4 text-left">
        <span class="text-xs font-bold uppercase tracking-wider text-primary">
          Katalog Unit & Sparepart
        </span>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-tight">
          Katalog AC Bekas & Sparepart Bergaransi
        </h1>
        <p class="text-base sm:text-lg text-base-content/80 leading-relaxed font-normal">
          Unit AC pilihan yang telah melalui uji kelayakan teknisi Lintang Teknik: dingin normal, kompresor sehat, bersih tuntas, dan disertai garansi resmi.
        </p>

        <!-- Category Filter Tabs -->
        <div v-if="categories.length > 2" class="flex flex-wrap gap-2 pt-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="btn btn-sm rounded-xl font-bold transition-all text-xs"
            :class="selectedCategory === cat 
              ? 'btn-primary text-white shadow-xs' 
              : 'btn-ghost bg-base-100 border border-base-200 text-base-content/70 hover:bg-base-200'"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </section>

    <!-- Product Grid -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Empty State -->
      <div
        v-if="filteredProducts.length === 0"
        class="card bg-base-100 border border-base-200/80 rounded-2xl p-12 text-center space-y-3"
      >
        <ShoppingBag class="size-10 mx-auto text-base-content/30" />
        <p class="font-bold text-base-content">Belum ada produk untuk kategori ini</p>
        <p class="text-sm text-base-content/60">Unit baru akan segera ditambahkan di katalog.</p>
      </div>

      <!-- Ready State -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <article
          v-for="item in filteredProducts"
          :key="item.id"
          class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
        >
          <!-- Image Container with Sold Overlay -->
          <div class="relative aspect-[4/3] bg-base-200 overflow-hidden">
            <NuxtLink :to="`/produk/${item.slug}`" class="block w-full h-full" tabindex="-1" aria-hidden="true">
              <img
                v-if="item.images && item.images.length > 0"
                :src="item.images[0]"
                :alt="item.nama"
                loading="lazy"
                class="w-full h-full object-cover bg-base-200 transition-transform duration-300 hover:scale-105"
                :class="item.status === 'terjual' ? 'grayscale opacity-75' : ''"
              />
              <div v-else class="w-full h-full flex items-center justify-center text-base-content/30">
                <Tag class="size-12" />
              </div>
            </NuxtLink>

            <!-- Status Badges -->
            <div class="absolute top-3 left-3 flex flex-wrap gap-2">
              <span
                v-if="item.status === 'terjual'"
                class="badge badge-error font-bold text-white shadow-sm"
              >
                TERJUAL
              </span>
              <span
                v-else
                class="badge badge-success text-white font-bold shadow-sm"
              >
                TERSEDIA
              </span>
            </div>

            <!-- Category Badge -->
            <div v-if="item.kategori" class="absolute top-3 right-3">
              <span class="badge badge-neutral/80 backdrop-blur-sm text-xs font-semibold">
                {{ item.kategori }}
              </span>
            </div>
          </div>

          <!-- Body -->
          <div class="card-body p-6 space-y-3">
            <div class="space-y-1">
              <p class="text-xl font-black text-primary">
                {{ formatRupiah(item.harga) }}
              </p>
              <h2 class="text-lg font-bold text-base-content leading-snug hover:text-primary transition-colors">
                <NuxtLink :to="`/produk/${item.slug}`">
                  {{ item.nama }}
                </NuxtLink>
              </h2>
            </div>

            <p class="text-sm text-base-content/70 line-clamp-2 leading-relaxed">
              {{ item.deskripsi }}
            </p>

            <div class="flex items-center gap-4 text-xs text-base-content/60 pt-1">
              <span v-if="item.kondisi" class="inline-flex items-center gap-1">
                <Tag class="size-3.5 text-primary" /> {{ item.kondisi }}
              </span>
              <span v-if="item.garansi" class="inline-flex items-center gap-1">
                <ShieldCheck class="size-3.5 text-success" /> {{ item.garansi }}
              </span>
            </div>
          </div>

          <!-- Footer Action -->
          <div class="px-6 pb-6 pt-3 border-t border-base-200 flex items-center justify-between gap-3">
            <span class="text-xs text-base-content/50">
              {{ item.status === 'terjual' ? 'Unit sudah laku' : 'Siap kirim & pasang' }}
            </span>
            <NuxtLink
              :to="`/produk/${item.slug}`"
              class="btn btn-sm text-xs font-bold gap-1 rounded-xl"
              :class="item.status === 'terjual' ? 'btn-ghost text-base-content/60' : 'btn-primary'"
            >
              Lihat Detail
              <ArrowRight class="size-3.5" />
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
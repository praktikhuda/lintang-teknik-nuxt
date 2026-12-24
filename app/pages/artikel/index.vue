<script setup>
import { 
  Newspaper, 
  ArrowRight, 
  Clock, 
  Flame, 
  MessageSquare, 
  CheckCircle2, 
  Star,
  Sparkles
} from 'lucide-vue-next';
import articles from '~/data/articles.json';
import { createWaLink } from '~/configs/menus.js';

definePageMeta({
  layout: 'public',
});

const SITE = 'https://lintang-teknik.praktik.web.id';
const allArticles = articles;

const selectedCategory = ref('Semua');
const categories = ['Semua', 'AC', 'Elektronik', 'Kelistrikan'];

const setCategory = (cat) => {
  selectedCategory.value = cat;
};

const formatDate = (d) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

// Bento Hero: 3 artikel unggulan teratas
const heroLead = computed(() => allArticles[0] || null);
const heroSide = computed(() => allArticles.slice(1, 3));

// Seluruh artikel yang cocok dengan filter kategori
const allFilteredArticles = computed(() => {
  if (selectedCategory.value === 'Semua') {
    return allArticles.slice(3);
  }
  return allArticles.filter((item) => item.category === selectedCategory.value);
});

// Semua artikel dirender langsung (tanpa "Lihat Lainnya") agar seluruh tautan
// ada di HTML statis hasil prerender dan bisa ditemukan crawler.
const visibleArticles = computed(() => allFilteredArticles.value);

// Spotlight items (artikel rekomendasi teknisi / paling krusial)
const spotlightArticles = computed(() => {
  const targetSlugs = [
    'mcb-sering-turun-beban-berlebih-korsleting',
    'suhu-ac-ideal-hemat-listrik-cara-mengatur-ac-di-rumah',
    'cara-merawat-mesin-cuci-agar-tidak-cepat-rusak',
    'jadwal-cuci-ac-rumah-kapan-waktu-tepat'
  ];
  const list = allArticles.filter(a => targetSlugs.includes(a.slug));
  return list.length ? list : allArticles.slice(3, 7);
});

const pageDesc = 'Tips, panduan, dan edukasi seputar perawatan AC, kelistrikan rumah, dan elektronik dari Lintang Teknik Yogyakarta.';

useHead({
  title: 'Artikel Tips AC, Listrik & Elektronik',
  meta: [
    { name: 'description', content: pageDesc },
    { property: 'og:title', content: 'Artikel Tips AC, Listrik & Elektronik · Lintang Teknik' },
    { property: 'og:description', content: pageDesc },
    { property: 'og:url', content: `${SITE}/artikel` },
  ],
  link: [{ rel: 'canonical', href: `${SITE}/artikel` }],
  script: [
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Artikel Tips AC, Listrik & Elektronik', url: `${SITE}/artikel`, isPartOf: { '@type': 'WebSite', name: 'Lintang Teknik', url: `${SITE}/` } }) },
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${SITE}/artikel` } ] }) }
  ]
});
</script>

<template>
  <div class="space-y-10 sm:space-y-12 py-6 sm:py-10">
    <!-- Bento Hero: Artikel Sorotan (Above-the-fold) -->
    <section v-if="allArticles.length >= 3" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        <!-- Lead Hero (Sisi Kiri: 8 Kolom) -->
        <article
          v-if="heroLead"
          class="lg:col-span-8 group relative rounded-3xl overflow-hidden border border-base-200/80 shadow-sm bg-neutral aspect-[16/11] sm:aspect-[16/10] lg:aspect-auto lg:h-[480px] flex flex-col justify-end p-6 sm:p-8 lg:p-10 transition-all"
        >
          <img
            v-if="heroLead.image"
            :src="heroLead.image.src"
            :alt="heroLead.image.alt || heroLead.title"
            loading="eager"
            fetchpriority="high"
            class="absolute inset-0 w-full h-full object-cover bg-base-200 group-hover:scale-105 transition-transform duration-700"
          />
          <!-- Gradient Overlay Keterbacaan Aksesibilitas -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20"></div>

          <!-- Konten Text Overlay -->
          <div class="relative z-10 space-y-3 sm:space-y-4 max-w-2xl">
            <div class="flex items-center gap-2.5">
              <span class="badge badge-primary text-white font-bold text-xs uppercase tracking-wider shadow-sm">
                {{ heroLead.category }}
              </span>
              <span class="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock class="size-3.5 text-primary" /> {{ heroLead.readingMinutes || 4 }} mnt baca
              </span>
            </div>

            <NuxtLink :to="`/artikel/${heroLead.slug}`" class="block">
              <h1 class="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight group-hover:text-primary transition-colors">
                {{ heroLead.title }}
              </h1>
            </NuxtLink>

            <p class="text-sm sm:text-base text-slate-200 line-clamp-2 leading-relaxed">
              {{ heroLead.description }}
            </p>

            <div class="pt-2 flex items-center justify-between text-xs text-slate-300 border-t border-white/15">
              <span>{{ heroLead.author || 'Tim Lintang Teknik' }} • {{ formatDate(heroLead.date) }}</span>
              <NuxtLink
                :to="`/artikel/${heroLead.slug}`"
                class="inline-flex items-center gap-1.5 font-bold text-white group-hover:text-primary transition-colors"
              >
                Baca Lengkap <ArrowRight class="size-3.5" />
              </NuxtLink>
            </div>
          </div>
        </article>

        <!-- Secondary Heroes (Sisi Kanan: 4 Kolom Bertumpuk) -->
        <div class="lg:col-span-4 flex flex-col gap-5 sm:gap-6">
          <article
            v-for="(sideItem, sIdx) in heroSide"
            :key="sideItem.slug"
            class="group relative rounded-3xl overflow-hidden border border-base-200/80 shadow-sm bg-neutral flex-1 min-h-[220px] sm:min-h-[225px] flex flex-col justify-end p-5 sm:p-6 transition-all"
          >
            <img
              v-if="sideItem.image"
              :src="sideItem.image.src"
              :alt="sideItem.image.alt || sideItem.title"
              loading="eager"
              :fetchpriority="sIdx === 0 ? 'high' : 'auto'"
              class="absolute inset-0 w-full h-full object-cover bg-base-200 group-hover:scale-105 transition-transform duration-700"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25"></div>

            <div class="relative z-10 space-y-2.5">
              <div class="flex items-center gap-2">
                <span class="badge badge-primary text-white font-bold text-[11px] uppercase tracking-wider">
                  {{ sideItem.category }}
                </span>
                <span class="text-[11px] font-medium text-slate-300">
                  {{ formatDate(sideItem.date) }}
                </span>
              </div>

              <NuxtLink :to="`/artikel/${sideItem.slug}`" class="block">
                <h3 class="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {{ sideItem.title }}
                </h3>
              </NuxtLink>

              <NuxtLink
                :to="`/artikel/${sideItem.slug}`"
                class="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 group-hover:text-primary transition-colors"
              >
                Baca Panduan <ArrowRight class="size-3" />
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Kontrol Kategori & Filter Tab -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between flex-wrap gap-4 border-b border-base-200 pb-4">
        <div class="flex items-center gap-2 overflow-x-auto py-1 max-w-full">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="setCategory(cat)"
            class="btn btn-sm rounded-xl font-bold transition-all text-xs"
            :class="selectedCategory === cat 
              ? 'btn-primary text-white shadow-xs' 
              : 'btn-ghost bg-base-100 border border-base-200 text-base-content/70 hover:bg-base-200'"
          >
            {{ cat }}
            <span v-if="cat === 'Semua'" class="text-[10px] opacity-75">({{ allArticles.length }})</span>
          </button>
        </div>
        <span class="text-xs text-base-content/60 font-medium">
          {{ allFilteredArticles.length }} artikel{{ selectedCategory === 'Semua' ? ' terbit' : ` kategori ${selectedCategory}` }}
        </span>
      </div>
    </section>

    <!-- Editorial Feed & Sidebar (Format 70:30) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <!-- Kolom Konten Utama (70% - 8 Kolom) -->
        <main class="lg:col-span-8 space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="text-xl sm:text-2xl font-black text-base-content tracking-tight flex items-center gap-2">
              <Sparkles class="size-5 text-primary" />
              {{ selectedCategory === 'Semua' ? 'Artikel Terbaru' : `Kategori: ${selectedCategory}` }}
            </h2>
          </div>

          <!-- Empty State -->
          <div
            v-if="allFilteredArticles.length === 0"
            class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl p-10 text-center space-y-2"
          >
            <Newspaper class="size-10 mx-auto text-base-content/30" />
            <p class="font-bold text-base-content">Belum ada artikel pada kategori ini</p>
            <p class="text-sm text-base-content/60">Pilih kategori lain untuk membaca artikel perawatan lainnya.</p>
          </div>

          <!-- Grid Artikel Feed & Tombol Lihat Lainnya -->
          <div v-else class="space-y-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <article
                v-for="item in visibleArticles"
                :key="item.slug"
                class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
              <div>
                <NuxtLink v-if="item.image" :to="`/artikel/${item.slug}`" class="block overflow-hidden aspect-[16/10] bg-base-200">
                  <img
                    :src="item.image.src"
                    :alt="item.image.alt || item.title"
                    :width="item.image.width || 1200"
                    :height="item.image.height || 630"
                    loading="lazy"
                    class="w-full h-full object-cover bg-base-200 group-hover:scale-105 transition-transform duration-500"
                  />
                </NuxtLink>

                <div class="card-body p-5 sm:p-6 space-y-2.5">
                  <div class="flex items-center justify-between text-xs">
                    <span class="badge badge-primary badge-soft font-bold">{{ item.category }}</span>
                    <span class="text-base-content/50 flex items-center gap-1">
                      <Clock class="size-3" /> {{ item.readingMinutes || 4 }} mnt
                    </span>
                  </div>

                  <NuxtLink :to="`/artikel/${item.slug}`" class="block">
                    <h3 class="text-lg font-bold text-base-content group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {{ item.title }}
                    </h3>
                  </NuxtLink>

                  <p class="text-xs sm:text-sm text-base-content/70 line-clamp-2 leading-relaxed">
                    {{ item.description }}
                  </p>
                </div>
              </div>

              <div class="px-5 sm:px-6 pb-5 pt-3 border-t border-base-200 flex items-center justify-between gap-3 text-xs">
                <time :datetime="item.date" class="text-base-content/60">{{ formatDate(item.date) }}</time>
                <NuxtLink
                  :to="`/artikel/${item.slug}`"
                  class="font-bold text-primary hover:text-primary-focus inline-flex items-center gap-1 group/btn"
                >
                  Baca
                  <ArrowRight class="size-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </NuxtLink>
              </div>
            </article>
          </div>

        </div>
      </main>

        <!-- Kolom Sidebar & Spotlight (30% - 4 Kolom) -->
        <aside class="lg:col-span-4 space-y-6">
          <!-- Widget Spotlight: Panduan Populer -->
          <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-3xl p-6 sm:p-7 space-y-5">
            <div class="flex items-center justify-between border-b border-base-200 pb-3.5">
              <h3 class="text-base font-black text-base-content uppercase tracking-wider flex items-center gap-2">
                <Flame class="size-4.5 text-primary" /> Spotlight Panduan
              </h3>
              <span class="badge badge-xs badge-neutral font-mono">Top Reads</span>
            </div>

            <div class="space-y-4">
              <NuxtLink
                v-for="(spot, idx) in spotlightArticles"
                :key="spot.slug"
                :to="`/artikel/${spot.slug}`"
                class="group flex items-start gap-3.5 pb-4 border-b border-base-200 last:border-b-0 last:pb-0"
              >
                <div class="w-7 h-7 rounded-xl bg-base-200 flex items-center justify-center font-mono font-black text-xs text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  0{{ idx + 1 }}
                </div>
                <div class="space-y-1 min-w-0">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-primary">
                    {{ spot.category }}
                  </span>
                  <h4 class="text-xs sm:text-sm font-bold text-base-content group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {{ spot.title }}
                  </h4>
                  <p class="text-[11px] text-base-content/50">
                    {{ formatDate(spot.date) }}
                  </p>
                </div>
              </NuxtLink>
            </div>
          </div>

          <!-- Widget Konversi: Panggilan Teknisi Panggilan Jogja -->
          <div class="card bg-base-100 border border-primary/30 shadow-sm rounded-3xl p-6 sm:p-7 space-y-5 relative overflow-hidden">
            <div class="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none"></div>

            <div class="space-y-3">
              <span class="badge badge-primary text-white font-bold text-[11px] shadow-xs">
                Respon Cepat
              </span>
              <h3 class="text-lg font-black text-base-content leading-tight">
                Punya Kendala AC atau Listrik di Rumah?
              </h3>
              <p class="text-xs text-base-content/70 leading-relaxed">
                Teknisi Lintang Teknik siap datang langsung ke lokasi Anda di wilayah Yogyakarta, Sleman, dan Bantul. Konsultasi awal tanpa biaya.
              </p>
            </div>

            <div class="space-y-2 text-xs text-base-content/80 font-medium">
              <div class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" />
                <span>Pengecekan akurat & bergaransi</span>
              </div>
              <div class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" />
                <span>Peralatan lengkap & profesional</span>
              </div>
              <div class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" />
                <span>Jadwal fleksibel (08.00 - 16.00 WIB)</span>
              </div>
            </div>

            <a
              :href="createWaLink('Halo Lintang Teknik, saya membaca artikel panduan dan ingin konsultasi kendala AC/listrik di rumah.')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary w-full text-white font-bold shadow-md rounded-2xl gap-2 hover:shadow-lg transition-all"
            >
              <MessageSquare class="size-4" />
              Chat Teknisi via WhatsApp
            </a>

            <div class="pt-2 text-center border-t border-base-200">
              <span class="text-[11px] text-base-content/60 inline-flex items-center gap-1.5 font-medium">
                <Star class="size-3.5 fill-warning text-warning" /> 4.9 Rating Google Maps
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

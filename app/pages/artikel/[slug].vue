<script setup>
import { computed } from 'vue';
import {
  ArrowLeft,
  ChevronRight,
  Home,
  Clock,
  Calendar,
  User,
  Tag,
  BookOpen,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
  CheckCircle2,
} from 'lucide-vue-next';
import articles from '~/data/articles.json';
import { createWaLink } from '~/configs/menus.js';

definePageMeta({
  layout: 'public',
});

const SITE = 'https://lintang-teknik.praktik.web.id';
const route = useRoute();
const article = articles.find((a) => a.slug === route.params.slug);

if (!article) {
  throw createError({ statusCode: 404, statusMessage: 'Artikel tidak ditemukan', fatal: true });
}

const url = `${SITE}/artikel/${article.slug}`;
const cover = article.image || null;
const image = `${SITE}${cover ? cover.src : '/images/jasa-cuci-ac-sleman-profesional.webp'}`;
const waLink = createWaLink(`Halo Lintang Teknik, saya baru baca artikel "${article.title}" dan ingin konsultasi.`);

const formatDate = (d) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

// Artikel Rekomendasi Terkait (Sidebar & Baca Juga)
const otherArticles = computed(() => articles.filter((a) => a.slug !== article.slug));

// 1 Artikel terbaik untuk box "Baca Juga :" di dalam isi teks
const bacaJugaArticle = computed(() => {
  const sameCat = otherArticles.value.find((a) => a.category === article.category);
  return sameCat || otherArticles.value[0] || null;
});

// Artikel untuk Sidebar Rekomendasi (3-4 artikel)
const sidebarArticles = computed(() => {
  const filtered = otherArticles.value.filter((a) => a.slug !== bacaJugaArticle.value?.slug);
  return filtered.slice(0, 4);
});

// Split konten HTML untuk menyisipkan box "Baca Juga :" ala portal berita
const splitContent = computed(() => {
  const html = article.html || '';
  if (!bacaJugaArticle.value) {
    return { part1: html, part2: '' };
  }
  const p1 = html.indexOf('</p>');
  if (p1 === -1) return { part1: html, part2: '' };
  const p2 = html.indexOf('</p>', p1 + 4);
  if (p2 === -1) return { part1: html, part2: '' };

  return {
    part1: html.slice(0, p2 + 4),
    part2: html.slice(p2 + 4),
  };
});

useHead({
  title: article.title,
  meta: [
    { name: 'description', content: article.description },
    { name: 'keywords', content: article.tags?.join(', ') || '' },
    { property: 'og:type', content: 'article' },
    { property: 'og:title', content: `${article.title} · Lintang Teknik` },
    { property: 'og:description', content: article.description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'article:published_time', content: article.date },
    { property: 'article:section', content: article.category },
  ],
  link: [{ rel: 'canonical', href: url }],
  script: [
    // 1. Schema NewsArticle untuk indeks cepat Google News & Search
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        dateModified: article.date,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        image: [image],
        inLanguage: 'id-ID',
        author: [
          {
            '@type': 'Organization',
            name: article.author || 'Tim Lintang Teknik',
            url: SITE,
          },
        ],
        publisher: {
          '@type': 'Organization',
          name: 'Lintang Teknik',
          url: SITE,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE}/images/logo-lintang-teknik.webp`,
          },
        },
      }),
    },
    // 2. Schema BreadcrumbList untuk hierarki SERP Google
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: `${SITE}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Artikel',
            item: `${SITE}/artikel`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: url,
          },
        ],
      }),
    },
  ],
});
</script>

<template>
  <div class="py-6 sm:py-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
      <!-- Breadcrumb Navigasi Hierarkis ala Media Online -->
      <nav aria-label="Breadcrumb" class="flex items-center flex-wrap gap-1.5 text-xs text-base-content/60">
        <NuxtLink to="/" class="inline-flex items-center gap-1 hover:text-primary transition-colors">
          <Home class="size-3.5" /> Beranda
        </NuxtLink>
        <ChevronRight class="size-3 text-base-content/40" />
        <NuxtLink to="/artikel" class="hover:text-primary transition-colors">
          Artikel
        </NuxtLink>
        <ChevronRight class="size-3 text-base-content/40" />
        <span class="badge badge-xs badge-soft badge-primary font-medium">{{ article.category }}</span>
        <ChevronRight class="size-3 text-base-content/40 hidden sm:inline-block" />
        <span class="truncate max-w-[200px] sm:max-w-xs text-base-content/80 font-medium hidden sm:inline-block">
          {{ article.title }}
        </span>
      </nav>

      <!-- Layout Dual-Column (Konten Utama + Sidebar Berita & Rekomendasi) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Kolom Konten Utama (8 Kolom) -->
        <main class="lg:col-span-8">
          <article class="card bg-base-100 border border-base-200/80 shadow-sm rounded-3xl p-6 sm:p-10 space-y-6">
            <!-- Header Artikel -->
            <header class="space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2">
                  <span class="badge badge-primary badge-sm font-bold uppercase tracking-wider">
                    {{ article.category }}
                  </span>
                </div>
                <ShareButton
                  :title="article.title"
                  :text="article.description"
                  :url="url"
                  label="Bagikan"
                  size="xs"
                  variant="ghost"
                />
              </div>

              <!-- Judul Utama (H1) -->
              <h1 class="text-2xl sm:text-3xl md:text-4xl font-black text-base-content tracking-tight leading-tight">
                {{ article.title }}
              </h1>

              <!-- Byline & Metadata Bar (Penulis • Tanggal • Waktu Baca) -->
              <div class="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-base-content/60 pb-3 border-b border-base-200">
                <div class="flex items-center gap-1.5 font-semibold text-base-content">
                  <User class="size-3.5 text-primary" />
                  <span>{{ article.author || 'Tim Lintang Teknik' }}</span>
                </div>
                <span>•</span>
                <div class="flex items-center gap-1.5">
                  <Calendar class="size-3.5" />
                  <time :datetime="article.date">{{ formatDate(article.date) }}</time>
                </div>
                <span>•</span>
                <div class="flex items-center gap-1.5">
                  <Clock class="size-3.5" />
                  <span>{{ article.readingMinutes || 4 }} mnt baca</span>
                </div>
              </div>

              <!-- Lead Paragraph / Ringkasan Awal -->
              <p class="text-base sm:text-lg text-base-content/80 font-medium leading-relaxed bg-base-200/50 p-4 sm:p-5 rounded-2xl border-l-4 border-primary">
                {{ article.description }}
              </p>
            </header>

            <!-- Featured Image (Cover Utama + Caption Jurnalisme) -->
            <figure v-if="cover" class="block! space-y-2.5">
              <img
                :src="cover.src"
                :alt="cover.alt"
                :width="cover.width"
                :height="cover.height"
                fetchpriority="high"
                class="w-full h-auto aspect-[1200/630] object-cover rounded-2xl bg-base-200"
              />
              <figcaption v-if="cover.credit" class="text-xs text-base-content/60 px-1 leading-normal">
                <span class="text-base-content/80 font-medium">{{ cover.alt || article.title }}.</span>
                Foto oleh
                <a
                  :href="cover.creditUrl"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  class="underline hover:text-primary font-medium"
                >
                  {{ cover.credit }} di {{ cover.source }}
                </a>
              </figcaption>
            </figure>

            <!-- Konten Artikel Bagian 1 -->
            <div class="artikel-prose border-t border-base-200 pt-6" v-html="splitContent.part1" />

            <!-- In-Article Cross Linking "Baca Juga :" (MetroTV Style) -->
            <div
              v-if="bacaJugaArticle"
              class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
            >
              <div class="space-y-1">
                <div class="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary">
                  <Sparkles class="size-3.5" /> Baca Juga:
                </div>
                <NuxtLink
                  :to="`/artikel/${bacaJugaArticle.slug}`"
                  class="block text-base sm:text-lg font-bold text-base-content hover:text-primary transition-colors leading-snug"
                >
                  {{ bacaJugaArticle.title }}
                </NuxtLink>
              </div>
              <NuxtLink
                :to="`/artikel/${bacaJugaArticle.slug}`"
                class="btn btn-primary btn-sm rounded-xl shrink-0 gap-1 font-bold"
              >
                Baca <ChevronRight class="size-3.5" />
              </NuxtLink>
            </div>

            <!-- Konten Artikel Bagian 2 (Sisa Teks) -->
            <div
              v-if="splitContent.part2"
              class="artikel-prose"
              v-html="splitContent.part2"
            />

            <!-- Tags Topik / Keyword Clustering -->
            <div v-if="article.tags && article.tags.length" class="pt-4 pb-2 border-t border-base-200 space-y-2">
              <span class="text-xs font-bold uppercase tracking-wider text-base-content/60 flex items-center gap-1.5">
                <Tag class="size-3.5" /> Tag Terkait:
              </span>
              <div class="flex flex-wrap items-center gap-2">
                <span
                  v-for="tag in article.tags"
                  :key="tag"
                  class="badge badge-outline border-base-300 text-xs text-base-content/80 font-medium py-2 px-3"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>

            <!-- Share Bar Bawah -->
            <div class="pt-4 pb-2 border-t border-base-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span class="text-sm text-base-content/70 font-medium">
                Suka artikel ini? Bagikan ke rekan atau keluarga:
              </span>
              <ShareButton
                :title="article.title"
                :text="article.description"
                :url="url"
                label="Bagikan Artikel"
                size="sm"
                variant="outline"
              />
            </div>

            <!-- Author Box (E-E-A-T Sinyal Otoritas Redaksi) -->
            <div class="rounded-2xl bg-base-200/50 border border-base-300/60 p-5 flex items-start gap-4">
              <div class="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <ShieldCheck class="size-6" />
              </div>
              <div class="space-y-1 text-sm">
                <p class="font-bold text-base-content">Ditinjau oleh Tim Teknisi Lintang Teknik</p>
                <p class="text-base-content/70 text-xs sm:text-sm leading-relaxed">
                  Artikel ini disusun dan divalidasi oleh teknisi spesialis pendingin ruangan dan kelistrikan rumah tangga Lintang Teknik Yogyakarta untuk memberikan solusi akurat dan aman bagi konsumen.
                </p>
              </div>
            </div>

            <!-- CTA Konsultasi Langsung -->
            <footer class="rounded-2xl bg-primary/10 border border-primary/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <p class="font-bold text-base-content">Perlu Bantuan Perbaikan atau Cuci AC?</p>
                <p class="text-sm text-base-content/70">Konsultasikan kendala perangkat Anda dengan teknisi kami sekarang.</p>
              </div>
              <a
                :href="waLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary rounded-xl gap-2 font-bold shrink-0 shadow-sm"
              >
                <PhoneCall class="size-4" /> Hubungi via WhatsApp
              </a>
            </footer>
          </article>
        </main>

        <!-- Kolom Sidebar (4 Kolom - Sticky) -->
        <aside class="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <!-- Widget 1: Artikel Rekomendasi / Populer -->
          <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-base-200">
              <h2 class="font-bold text-base text-base-content flex items-center gap-2">
                <BookOpen class="size-4 text-primary" /> Rekomendasi Lainnya
              </h2>
              <NuxtLink to="/artikel" class="text-xs text-primary font-semibold hover:underline">
                Semua
              </NuxtLink>
            </div>

            <div class="space-y-4">
              <NuxtLink
                v-for="item in sidebarArticles"
                :key="item.slug"
                :to="`/artikel/${item.slug}`"
                class="group flex items-start gap-3 transition-colors"
              >
                <img
                  v-if="item.image"
                  :src="item.image.src"
                  :alt="item.image.alt"
                  loading="lazy"
                  class="size-16 sm:size-18 rounded-xl object-cover bg-base-200 shrink-0 group-hover:opacity-90"
                />
                <div class="space-y-1 min-w-0">
                  <span class="badge badge-xs badge-soft badge-primary font-semibold">{{ item.category }}</span>
                  <h3 class="text-xs sm:text-sm font-bold text-base-content group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {{ item.title }}
                  </h3>
                  <p class="text-[11px] text-base-content/50">{{ formatDate(item.date) }}</p>
                </div>
              </NuxtLink>
            </div>
          </div>

          <!-- Widget 2: Layanan Cepat Lintang Teknik -->
          <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 class="font-bold text-base text-base-content flex items-center gap-2">
              <Wrench class="size-4 text-primary" /> Layanan Kami
            </h2>
            <ul class="space-y-2.5 text-xs sm:text-sm text-base-content/80">
              <li class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" /> Cuci AC & Perawatan Rutin
              </li>
              <li class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" /> Tambah & Isi Ulang Freon
              </li>
              <li class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" /> Perbaikan AC Bocor & Mati Total
              </li>
              <li class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" /> Servis Kulkas & Mesin Cuci
              </li>
              <li class="flex items-center gap-2">
                <CheckCircle2 class="size-4 text-primary shrink-0" /> Instalasi Kelistrikan Rumah
              </li>
            </ul>
            <div class="pt-2 border-t border-base-200">
              <a
                :href="waLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm btn-block rounded-xl gap-2 font-bold"
              >
                <PhoneCall class="size-3.5" /> Tanya Estimasi Biaya
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.artikel-prose {
  color: var(--color-base-content);
  line-height: 1.85;
  font-size: 1.05rem;
}
.artikel-prose :deep(h2) {
  font-size: 1.55rem;
  font-weight: 800;
  margin: 2.2rem 0 0.85rem;
  line-height: 1.35;
  color: var(--color-base-content);
}
.artikel-prose :deep(h3) {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 1.6rem 0 0.6rem;
  color: var(--color-base-content);
}
.artikel-prose :deep(p) {
  margin: 1rem 0;
  color: var(--color-base-content);
}
.artikel-prose :deep(ul),
.artikel-prose :deep(ol) {
  margin: 1rem 0;
  padding-left: 1.5rem;
}
.artikel-prose :deep(ul) {
  list-style: disc;
}
.artikel-prose :deep(ol) {
  list-style: decimal;
}
.artikel-prose :deep(li) {
  margin: 0.35rem 0;
}
.artikel-prose :deep(strong) {
  font-weight: 700;
  color: var(--color-base-content);
}
.artikel-prose :deep(a) {
  color: var(--color-primary);
  text-decoration: underline;
  font-weight: 600;
}
.artikel-prose :deep(blockquote) {
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
  border-left: 4px solid var(--color-primary);
  background: var(--color-base-200);
  border-radius: 0.75rem;
}
.artikel-prose :deep(blockquote p),
.artikel-prose :deep(blockquote ul) {
  margin: 0.4rem 0;
}
.artikel-prose :deep(code) {
  background: var(--color-base-200);
  padding: 0.1rem 0.35rem;
  border-radius: 0.35rem;
  font-size: 0.9em;
}
</style>

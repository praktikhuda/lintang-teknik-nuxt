<script setup>
import { ref } from 'vue';
import { 
  Plus, 
  Minus, 
  HelpCircle, 
  PhoneCall, 
  MessageSquareQuote,
  ShieldCheck
} from 'lucide-vue-next';
import { faqList } from '~/data/content.js';
import { createWaLink, contactInfo } from '~/configs/menus.js';

definePageMeta({
  layout: 'public',
});

useHead({
  title: 'Tanya Jawab (FAQ) | Lintang Teknik AC Jogja',
  meta: [
    { name: 'description', content: 'Pertanyaan yang sering diajukan seputar layanan service AC, cuci, perbaikan, isi freon, jaminan garansi, dan biaya teknisi Lintang Teknik Jogja.' },
    { property: 'og:title', content: 'Tanya Jawab (FAQ) - Lintang Teknik AC Jogja' },
    { property: 'og:description', content: 'Pertanyaan seputar layanan service, cuci, perbaikan, biaya, dan garansi AC di Yogyakarta.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://lintang-teknik.praktik.web.id/faq' }
  ],
  script: [
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqList.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) },
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://lintang-teknik.praktik.web.id/' }, { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://lintang-teknik.praktik.web.id/faq' } ] }) }
  ]
});

const openIndex = ref(0);

const toggleFaq = (index) => {
  openIndex.value = openIndex.value === index ? null : index;
};
</script>

<template>
  <div class="space-y-16 sm:space-y-24 py-8 sm:py-16">
    <!-- Header Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
      <span class="text-xs font-bold uppercase tracking-wider text-primary">
        Pertanyaan Umum — Lintang Teknik
      </span>
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-tight">
        Pertanyaan yang Sering Diajukan (FAQ)
      </h1>
      <p class="text-base sm:text-lg text-base-content/75 max-w-2xl mx-auto leading-relaxed">
        Temukan jawaban lengkap atas pertanyaan umum seputar biaya, estimasi pengerjaan, dan jaminan garansi layanan AC Lintang Teknik.
      </p>
    </section>

    <!-- Accordion FAQ Modern (Gaya Bersih Versi Lama) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="space-y-4">
        <div 
          v-for="(item, idx) in faqList" 
          :key="idx"
          class="rounded-2xl border transition-all duration-200 overflow-hidden bg-base-100"
          :class="openIndex === idx ? 'border-primary/50 shadow-md ring-1 ring-primary/20' : 'border-base-200 hover:border-base-300'"
        >
          <button
            class="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 transition-colors select-none"
            :class="openIndex === idx ? 'bg-primary/5' : 'hover:bg-base-200/50'"
            @click="toggleFaq(idx)"
            :aria-expanded="openIndex === idx"
          >
            <span class="font-bold text-base sm:text-lg text-base-content leading-snug">
              {{ item.q }}
            </span>
            <div 
              class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors"
              :class="openIndex === idx ? 'bg-primary text-white' : 'bg-base-200 text-base-content/60'"
            >
              <Minus v-if="openIndex === idx" class="size-4" />
              <Plus v-else class="size-4" />
            </div>
          </button>

          <div 
            v-show="openIndex === idx"
            class="p-5 sm:p-6 pt-0 border-t border-base-200/60 bg-base-100/50"
          >
            <p class="text-sm sm:text-base text-base-content/80 leading-relaxed font-normal pt-4">
              {{ item.a }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Box Konsultasi Tambahan -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="p-8 sm:p-10 rounded-3xl bg-neutral text-neutral-content text-center space-y-6 shadow-xl">
        <h3 class="text-2xl sm:text-3xl font-extrabold text-white">
          Punya Pertanyaan Lain yang Belum Terjawab?
        </h3>
        <p class="text-sm sm:text-base text-neutral-content/80 max-w-xl mx-auto leading-relaxed">
          Hubungi customer service teknis kami langsung via WhatsApp untuk respon cepat dan konsultasi kendala AC Anda secara gratis.
        </p>
        <div class="pt-2">
          <a 
            :href="createWaLink()" 
            target="_blank" 
            rel="noopener noreferrer"
            class="btn btn-primary btn-md rounded-xl px-8 gap-2.5 font-bold text-white shadow-lg shadow-primary/30 hover:scale-[1.02] transition-all"
          >
            <PhoneCall class="size-4.5" />
            Tanya via WhatsApp Sekarang
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

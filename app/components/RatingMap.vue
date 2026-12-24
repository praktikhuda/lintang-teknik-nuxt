<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-vue-next';
import { reviewSummary } from '~/data/content.js';
import reviewsData from '~/data/reviews.json';

const start = ref(0);
const limit = ref(3);

const scoreText = computed(() => `${reviewsData.rating.toFixed(1)} Bintang · ${reviewsData.count} Ulasan di Google Maps`);
const reviewsList = computed(() => reviewsData.reviews || []);

const itemWidth = computed(() => 100 / limit.value);

const updateLimit = () => {
  if (typeof window === 'undefined') return;
  const w = window.innerWidth;
  if (w < 640) limit.value = 1;
  else if (w < 1024) limit.value = 2;
  else limit.value = 3;

  if (start.value > reviewsList.value.length - limit.value) {
    start.value = Math.max(0, reviewsList.value.length - limit.value);
  }
};

const next = () => {
  if (start.value < reviewsList.value.length - limit.value) {
    start.value++;
  } else {
    start.value = 0;
  }
};

const prev = () => {
  if (start.value > 0) {
    start.value--;
  } else {
    start.value = Math.max(0, reviewsList.value.length - limit.value);
  }
};

let autoPlayTimer = null;
const startAutoPlay = () => {
  if (autoPlayTimer) clearInterval(autoPlayTimer);
  autoPlayTimer = setInterval(next, 5000);
};

const stopAutoPlay = () => {
  if (autoPlayTimer) clearInterval(autoPlayTimer);
};

// Touch / Swipe
let touchStartX = 0;
let touchEndX = 0;

const onTouchStart = (e) => {
  stopAutoPlay();
  touchStartX = e.changedTouches[0].screenX;
};

const onTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) next();
    else prev();
  }
  startAutoPlay();
};

onMounted(() => {
  updateLimit();
  startAutoPlay();
  window.addEventListener('resize', updateLimit);
});

onBeforeUnmount(() => {
  stopAutoPlay();
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', updateLimit);
  }
});
</script>

<template>
  <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-3xl p-6 sm:p-10 lg:p-12 space-y-10">
    <!-- Header Rating & Google Badge -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content tracking-tight mb-3">
          {{ reviewSummary.title }}
        </h2>
        <p class="text-sm sm:text-base text-base-content/80 leading-relaxed italic border-l-4 border-brand-orange pl-4 py-1">
          "{{ reviewSummary.thankYouMessage }}"
        </p>
      </div>

      <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-2xl bg-base-200/50 border border-base-300/70">
        <img
          src="/images/logo-google.webp"
          alt="Logo Google Maps Lintang Teknik"
          class="w-16 h-auto object-contain shrink-0"
          width="64"
          height="64"
          loading="lazy"
        />
        <div class="space-y-1">
          <div class="flex items-center gap-1.5 text-warning">
            <Star class="size-4.5 fill-warning" v-for="i in 5" :key="i" />
          </div>
          <div class="font-bold text-sm sm:text-base text-base-content">
            {{ scoreText }}
          </div>
          <a
            :href="reviewsData.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange hover:underline pt-1"
          >
            Buka Ulasan Resmi di Google Maps
            <ExternalLink class="size-3" />
          </a>
        </div>
      </div>
    </div>

    <!-- Review Carousel Section -->
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-4">
        <div>
          <h3 class="font-bold text-base text-base-content">{{ reviewSummary.subHeading }}</h3>
          <p class="text-xs text-base-content/50">{{ reviewSummary.subText }}</p>
        </div>

        <!-- Tombol Navigasi Desktop & Mobile -->
        <div class="flex items-center gap-2">
          <button
            @click="prev"
            class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-base-300 bg-base-100 hover:bg-brand-orange hover:text-white hover:border-brand-orange text-base-content flex items-center justify-center transition-all shadow-sm active:scale-95"
            aria-label="Ulasan Sebelumnya"
          >
            <ChevronLeft class="size-4.5 sm:size-5" />
          </button>
          <button
            @click="next"
            class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-base-300 bg-base-100 hover:bg-brand-orange hover:text-white hover:border-brand-orange text-base-content flex items-center justify-center transition-all shadow-sm active:scale-95"
            aria-label="Ulasan Selanjutnya"
          >
            <ChevronRight class="size-4.5 sm:size-5" />
          </button>
        </div>
      </div>

      <!-- Slider Container -->
      <div
        class="overflow-hidden w-full select-none"
        @mouseenter="stopAutoPlay"
        @mouseleave="startAutoPlay"
        @touchstart="onTouchStart"
        @touchend="onTouchEnd"
      >
        <div
          class="flex transition-transform duration-500 ease-out -mx-2.5"
          :style="{ transform: `translateX(-${start * itemWidth}%)` }"
        >
          <div
            v-for="(rev, idx) in reviewsList"
            :key="`${rev.name}-${idx}`"
            class="shrink-0 px-2.5"
            :style="{ width: `${itemWidth}%` }"
          >
            <div class="p-5 rounded-2xl bg-base-200/60 border border-base-300/70 space-y-3 h-full flex flex-col justify-between hover:border-brand-orange transition-colors">
              <div class="space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-3">
                    <span class="w-8 h-8 rounded-full flex items-center justify-center bg-brand-orange text-white font-bold text-xs uppercase shadow-sm">
                      {{ rev.name.slice(0, 1) }}
                    </span>
                    <span class="font-bold text-sm text-base-content line-clamp-1">{{ rev.name }}</span>
                  </div>
                  <span class="text-[11px] text-base-content/50 shrink-0">{{ rev.date }}</span>
                </div>

                <div class="flex text-warning">
                  <Star class="size-3.5 fill-warning" v-for="i in rev.rating" :key="i" />
                </div>

                <p class="text-xs text-base-content/75 leading-relaxed line-clamp-4">
                  "{{ rev.comment }}"
                </p>
              </div>

              <div class="pt-2 border-t border-base-200/70 text-[10px] text-base-content/50 flex items-center justify-between">
                <span>Google Maps Verified</span>
                <span>⭐ {{ rev.rating }}.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Indicator Dots -->
      <div class="flex items-center justify-center gap-1.5 pt-2">
        <button
          v-for="idx in Math.max(1, reviewsList.length - limit + 1)"
          :key="idx"
          @click="start = idx - 1"
          class="h-2 rounded-full transition-all duration-300"
          :class="start === idx - 1 ? 'w-6 bg-brand-orange' : 'w-2 bg-base-300 hover:bg-base-content/30'"
          :aria-label="`Slide Ulasan ${idx}`"
        />
      </div>
    </div>
  </div>
</template>

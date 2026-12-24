<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { ChevronLeft, ChevronRight, MapPin, ShieldCheck, Camera } from 'lucide-vue-next';
import { galleryShowcase } from '~/data/content.js';

const start = ref(0);
const limit = ref(3);

const itemWidth = computed(() => 100 / limit.value);

const updateLimit = () => {
  if (typeof window === 'undefined') return;
  const w = window.innerWidth;
  if (w < 640) limit.value = 1;
  else if (w < 1024) limit.value = 2;
  else limit.value = 3;

  if (start.value > galleryShowcase.length - limit.value) {
    start.value = Math.max(0, galleryShowcase.length - limit.value);
  }
};

const next = () => {
  if (start.value < galleryShowcase.length - limit.value) {
    start.value++;
  } else {
    start.value = 0;
  }
};

const prev = () => {
  if (start.value > 0) {
    start.value--;
  } else {
    start.value = Math.max(0, galleryShowcase.length - limit.value);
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

// Touch / Swipe Support
let touchStartX = 0;
let touchEndX = 0;

const onTouchStart = (e) => {
  stopAutoPlay();
  touchStartX = e.changedTouches[0].screenX;
};

const onTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
  startAutoPlay();
};

const handleSwipe = () => {
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) {
      next(); // Swipe Kiri -> Next
    } else {
      prev(); // Swipe Kanan -> Prev
    }
  }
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
  <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-3xl p-6 sm:p-10 lg:p-12 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-base-100 border border-base-300 shadow-xs text-base-content text-xs font-bold uppercase tracking-wider mb-2">
          <Camera class="size-3.5" /> Dokumentasi Lapangan
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-base-content tracking-tight">
          Foto Kegiatan & Hasil Kerja Nyata
        </h2>
        <p class="text-sm text-base-content/70 mt-1">
          Dokumentasi pengerjaan langsung di hunian, kantor, dan kos area Yogyakarta.
        </p>
      </div>

      <!-- Tombol Navigasi Desktop -->
      <div class="hidden sm:flex items-center gap-2 shrink-0">
        <button
          @click="prev"
          class="w-10 h-10 rounded-full border border-base-300 bg-base-100 hover:bg-brand-orange hover:text-white hover:border-brand-orange text-base-content flex items-center justify-center transition-all shadow-sm active:scale-95"
          aria-label="Foto Sebelumnya"
        >
          <ChevronLeft class="size-5" />
        </button>
        <button
          @click="next"
          class="w-10 h-10 rounded-full border border-base-300 bg-base-100 hover:bg-brand-orange hover:text-white hover:border-brand-orange text-base-content flex items-center justify-center transition-all shadow-sm active:scale-95"
          aria-label="Foto Selanjutnya"
        >
          <ChevronRight class="size-5" />
        </button>
      </div>
    </div>

    <!-- Carousel Viewport dengan Tombol Overlay Floating -->
    <div 
      class="relative overflow-hidden w-full select-none"
      @mouseenter="stopAutoPlay"
      @mouseleave="startAutoPlay"
      @touchstart="onTouchStart"
      @touchend="onTouchEnd"
    >
      <!-- Tombol Navigasi Overlay di atas Gambar (Mobile Friendly) -->
      <button
        @click="prev"
        class="sm:hidden absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-900/80 text-white backdrop-blur-sm flex items-center justify-center shadow-lg active:scale-90"
        aria-label="Foto Sebelumnya"
      >
        <ChevronLeft class="size-5" />
      </button>

      <button
        @click="next"
        class="sm:hidden absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-900/80 text-white backdrop-blur-sm flex items-center justify-center shadow-lg active:scale-90"
        aria-label="Foto Selanjutnya"
      >
        <ChevronRight class="size-5" />
      </button>

      <div
        class="flex transition-transform duration-500 ease-out -mx-3"
        :style="{ transform: `translateX(-${start * itemWidth}%)` }"
      >
        <div
          v-for="item in galleryShowcase"
          :key="item.title"
          class="shrink-0 px-3"
          :style="{ width: `${itemWidth}%` }"
        >
          <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl overflow-hidden hover:shadow-md hover:border-brand-orange transition-all flex flex-col h-full">
            <div class="relative h-56 sm:h-52 w-full overflow-hidden bg-base-200">
              <img
                :src="item.image"
                :alt="item.imageAlt || item.title"
                class="w-full h-full object-cover bg-base-200 transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
              <div class="absolute bottom-2.5 left-2.5 bg-neutral/80 backdrop-blur-sm text-neutral-content px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
                <MapPin class="size-3 text-brand-orange" />
                {{ item.location }}
              </div>
            </div>
            <div class="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <h3 class="text-sm font-bold text-base-content mb-1">
                  {{ item.title }}
                </h3>
                <p class="text-xs text-base-content/70 leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
              <div class="pt-2 border-t border-base-200/60 flex items-center justify-between text-[11px] text-base-content/60 font-medium">
                <span class="inline-flex items-center gap-1 text-brand-orange font-bold">
                  <ShieldCheck class="size-3.5" /> SOP Teruji
                </span>
                <span>Dokumentasi Nyata</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Indicator Dots (Mobile & Desktop) -->
    <div class="flex items-center justify-center gap-1.5 pt-2">
      <button
        v-for="idx in Math.max(1, galleryShowcase.length - limit + 1)"
        :key="idx"
        @click="start = idx - 1"
        class="h-2 rounded-full transition-all duration-300"
        :class="start === idx - 1 ? 'w-6 bg-brand-orange' : 'w-2 bg-base-300 hover:bg-base-content/30'"
        :aria-label="`Slide ${idx}`"
      />
    </div>
  </div>
</template>

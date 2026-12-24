<script setup>
import { CheckCircle2 } from 'lucide-vue-next';
import { serviceDetails, servicesCatalog } from '~/data/content.js';

const props = defineProps({
  slug: { type: String, required: true },
});

const detail = computed(() => serviceDetails[props.slug] || null);
const otherServices = computed(() => servicesCatalog.filter((s) => s.slug !== props.slug));
</script>

<template>
  <div v-if="detail" class="space-y-10">
    <p class="text-base sm:text-lg text-base-content/80 leading-relaxed max-w-4xl">
      {{ detail.intro }}
    </p>

    <div class="grid gap-6 lg:grid-cols-2">
      <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl p-5 sm:p-7">
        <h2 class="text-xl font-black text-base-content mb-4">{{ detail.signsTitle }}</h2>
        <ul class="space-y-3">
          <li v-for="item in detail.signs" :key="item" class="flex items-start gap-2.5 text-sm sm:text-base text-base-content/80">
            <CheckCircle2 class="size-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>

      <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl p-5 sm:p-7">
        <h2 class="text-xl font-black text-base-content mb-4">{{ detail.tipsTitle }}</h2>
        <ul class="space-y-3 list-disc pl-5 marker:text-primary text-sm sm:text-base text-base-content/80">
          <li v-for="tip in detail.tips" :key="tip">{{ tip }}</li>
        </ul>
        <div v-if="detail.related?.length" class="mt-6 pt-5 border-t border-base-200">
          <p class="text-xs font-bold uppercase tracking-wider text-base-content/60 mb-2">Baca juga</p>
          <ul class="space-y-1.5">
            <li v-for="r in detail.related" :key="r.to">
              <NuxtLink :to="r.to" class="text-sm font-semibold text-primary hover:underline">{{ r.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl p-5 sm:p-7">
      <h2 class="text-xl font-black text-base-content mb-5">{{ detail.processTitle }}</h2>
      <ol class="grid gap-5 sm:grid-cols-2">
        <li v-for="(step, i) in detail.process" :key="step.title" class="flex gap-3.5">
          <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content text-sm font-black">{{ i + 1 }}</span>
          <div class="min-w-0">
            <h3 class="font-bold text-base-content">{{ step.title }}</h3>
            <p class="text-sm text-base-content/70 leading-relaxed">{{ step.description }}</p>
          </div>
        </li>
      </ol>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-black text-base-content">Pertanyaan Seputar Layanan Ini</h2>
      <details v-for="f in detail.faqs" :key="f.q" class="group card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl">
        <summary class="cursor-pointer list-none p-4 sm:p-5 font-bold text-base-content flex items-center justify-between gap-3">
          <span>{{ f.q }}</span>
          <span class="text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
        </summary>
        <p class="px-4 sm:px-5 pb-4 sm:pb-5 text-sm sm:text-base text-base-content/80 leading-relaxed">{{ f.a }}</p>
      </details>
    </div>

    <div>
      <p class="text-xs font-bold uppercase tracking-wider text-base-content/60 mb-2">Layanan lainnya</p>
      <div class="flex flex-wrap gap-2">
        <NuxtLink
          v-for="s in otherServices"
          :key="s.slug"
          :to="`/daftar-layanan/${s.slug}`"
          class="px-3 py-1.5 rounded-lg bg-base-100 border border-base-300 text-sm font-semibold text-base-content hover:text-primary transition-colors"
        >{{ s.title }}</NuxtLink>
      </div>
    </div>
  </div>
</template>

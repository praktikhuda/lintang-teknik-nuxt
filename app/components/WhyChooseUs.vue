<script setup>
import { 
  ShieldCheck, 
  Users, 
  Sparkles, 
  Clock, 
  CheckCircle2,
  Award
} from 'lucide-vue-next';
import { whyChooseUs } from '~/data/content.js';

const icons = [ShieldCheck, Users, Sparkles, Clock, CheckCircle2];
</script>

<template>
  <section class="py-12 sm:py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-base-100 border border-base-300 shadow-xs text-base-content text-xs font-bold uppercase tracking-wider mb-3">
          <Award class="size-3.5" /> Keunggulan Kami
        </div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content tracking-tight">
          {{ whyChooseUs.title }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="(item, idx) in whyChooseUs.items" 
          :key="item.title"
          class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl hover:border-primary/40 hover:shadow-md transition-all"
          :class="{ 'md:col-span-2 lg:col-span-1': idx === 4 }"
        >
          <div class="card-body p-6 sm:p-7">
            <div class="flex items-center justify-between mb-4">
              <div class="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                <component :is="icons[idx % icons.length]" class="size-5.5" />
              </div>
              <span class="text-xs font-black tracking-wider text-base-content/30">{{ item.number }}</span>
            </div>
            <h3 class="card-title text-base sm:text-lg font-bold text-base-content mb-2">
              {{ item.title }}
            </h3>
            <p class="text-sm text-base-content/70 leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

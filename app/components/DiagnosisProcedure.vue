<script setup>
import { 
  ClipboardCheck, 
  MessageSquare, 
  Eye, 
  Zap, 
  Gauge, 
  Cpu, 
  FileCheck 
} from 'lucide-vue-next';
import { diagnosisProcedure } from '~/data/content.js';

const stepIcons = [MessageSquare, Eye, Zap, Gauge, Cpu, FileCheck];
</script>

<template>
  <section class="py-12 sm:py-16 bg-base-100 border-y border-base-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-base-100 border border-base-300 shadow-xs text-base-content text-xs font-bold uppercase tracking-wider mb-3">
          <ClipboardCheck class="size-3.5" /> Standar Operasional Presisi
        </div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content tracking-tight mb-4">
          {{ diagnosisProcedure.title }}
        </h2>
        <p class="text-sm sm:text-base text-base-content/70 leading-relaxed">
          {{ diagnosisProcedure.intro }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="(item, idx) in diagnosisProcedure.steps" 
          :key="item.step"
          class="card bg-base-200/60 border border-base-300/70 shadow-sm rounded-2xl relative overflow-hidden"
        >
          <div class="card-body p-6">
            <div class="flex items-center justify-between mb-4">
              <div class="w-10 h-10 rounded-xl bg-primary text-primary-content flex items-center justify-center font-bold text-sm shadow-sm">
                {{ item.step }}
              </div>
              <div class="w-9 h-9 rounded-xl bg-base-100 flex items-center justify-center text-primary">
                <component :is="stepIcons[idx % stepIcons.length]" class="size-4.5" />
              </div>
            </div>
            <h3 class="card-title text-base font-bold text-base-content mb-2">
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

<script setup>
import { 
  PhoneCall, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-vue-next';
import { contactInfo, createWaLink } from '~/configs/menus.js';
import { servicesCatalog } from '~/data/content.js';
</script>

<template>
  <footer class="bg-[#0f172a] text-slate-100 border-t border-slate-800 mt-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Kolom 1 - Profil Singkat -->
        <div class="space-y-5">
          <div class="flex items-center gap-3">
            <img 
              src="/images/logo-lintang-teknik.webp" 
              alt="Logo Lintang Teknik" 
              class="h-10 w-auto object-contain brightness-110"
              width="40"
              height="40"
              loading="lazy"
            />
            <h3 class="font-black text-2xl tracking-tight text-white">Lintang Teknik</h3>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed font-normal">
            Lintang Teknik hadir sebagai penyedia layanan AC panggilan yang dapat diandalkan untuk area Yogyakarta, Sleman, dan Bantul dengan mengutamakan kualitas kerja serta ketepatan jadwal.
          </p>
          <div>
            <a 
              :href="createWaLink()" 
              target="_blank" 
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-white bg-brand-orange hover:brightness-110 transition-all shadow-lg"
            >
              <PhoneCall class="size-4.5" />
              Hubungi Kami
            </a>
          </div>
        </div>

        <!-- Kolom 2 - Office -->
        <div class="space-y-4">
          <h4 class="font-bold text-lg text-white flex items-center gap-2">
            <MapPin class="size-4.5 text-brand-orange" />
            Office:
          </h4>
          <p class="text-sm text-slate-300 leading-relaxed">
            Lintang Teknik mempersembahkan pelayanan service AC Jogja dengan standar kejujuran teknisi dan hasil bergaransi.
          </p>
          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2 mt-2">
            <div class="flex items-center gap-2 text-xs font-bold text-brand-orange">
              <Clock class="size-3.5" />
              Waktu Operasional:
            </div>
            <p class="text-xs text-white font-semibold">
              {{ contactInfo.operationalHours }}
            </p>
            <p class="text-[11px] text-slate-400">
              Area: Sleman, Kota Jogja, & Bantul
            </p>
          </div>
        </div>

        <!-- Kolom 3 - Hubungi Kami -->
        <div class="space-y-4">
          <h4 class="font-bold text-lg text-white flex items-center gap-2">
            <PhoneCall class="size-4.5 text-brand-orange" />
            Hubungi kami:
          </h4>
          <p class="text-sm text-slate-300">
            Respon cepat chat atau panggilan konsultasi:
          </p>
          <a 
            :href="createWaLink()"
            target="_blank"
            rel="noopener noreferrer" 
            class="inline-block p-4 rounded-xl bg-slate-800/90 border border-slate-700 hover:border-brand-orange transition-colors w-full group shadow-sm"
          >
            <span class="text-xs text-slate-400 block mb-1">Nomor WhatsApp Resmi:</span>
            <span class="text-2xl font-black text-brand-orange group-hover:underline tracking-wide">
              {{ contactInfo.phoneDisplay }}
            </span>
          </a>
          <div class="flex items-center gap-2 text-xs text-slate-300 font-medium">
            <ShieldCheck class="size-4 text-emerald-400" />
            <span>Garansi resmi pada setiap pengerjaan</span>
          </div>
        </div>

        <!-- Kolom 4 - Daftar Tautan Layanan -->
        <div class="space-y-4">
          <h4 class="font-bold text-lg text-white">
            Layanan:
          </h4>
          <ul class="space-y-2.5">
            <li v-for="service in servicesCatalog" :key="service.slug">
              <NuxtLink 
                :to="`/daftar-layanan/${service.slug}`"
                class="text-sm text-slate-300 hover:text-brand-orange transition-colors flex items-center gap-2 group"
              >
                <ArrowRight class="size-3 text-brand-orange/70 group-hover:translate-x-1 transition-transform" />
                <span>{{ service.title }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Copyright -->
      <div class="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>© 2026 Lintang Teknik. All Rights Reserved</p>
        <p class="font-medium text-slate-300">Service AC Panggilan Terpercaya di Yogyakarta</p>
      </div>
    </div>
  </footer>
</template>

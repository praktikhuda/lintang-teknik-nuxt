<script setup>
import { ref, onMounted } from 'vue';
import { 
  SunMoon, 
  Menu as MenuIcon, 
  X, 
  PhoneCall, 
  ChevronRight,
  Sun,
  Moon,
  Laptop
} from 'lucide-vue-next';
import { publicMenus, createWaLink } from '~/configs/menus.js';
import { useTheme } from '~/composables/useTheme.js';

const route = useRoute();
const { currentTheme, setTheme, initTheme } = useTheme();
const isMobileOpen = ref(false);

const closeMobileMenu = () => {
  isMobileOpen.value = false;
};

onMounted(() => {
  initTheme();
});
</script>

<template>
  <header class="sticky top-0 z-50 backdrop-blur-md bg-base-100/90 border-b border-base-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
      <!-- Brand Logo WebP -->
      <NuxtLink to="/" class="flex items-center gap-3 group" @click="closeMobileMenu">
        <img 
          src="/images/logo-lintang-teknik.webp" 
          alt="Logo Lintang Teknik" 
          class="h-10 w-auto object-contain transition-transform group-hover:scale-105"
          width="40"
          height="40"
        />
        <div class="flex flex-col">
          <span class="font-extrabold text-xl tracking-tight text-base-content leading-tight">
            Lintang Teknik
          </span>
          <span class="text-[11px] text-base-content/60 font-medium">Service AC Panggilan Jogja</span>
        </div>
      </NuxtLink>

      <!-- Desktop Nav Items (Config-Driven) -->
      <nav class="hidden md:flex items-center gap-1 lg:gap-2">
        <NuxtLink 
          v-for="item in publicMenus" 
          :key="item.path" 
          :to="item.path"
          class="px-3.5 py-2 rounded-xl text-sm font-medium transition-colors"
          :class="route.path === item.path ? 'bg-base-200 text-primary font-bold border border-base-300/70' : 'text-base-content/80 hover:text-primary hover:bg-base-200'"
        >
          {{ item.title }}
        </NuxtLink>
      </nav>

      <!-- Right Actions: Theme Selector & CTA Button -->
      <div class="flex items-center gap-2 sm:gap-3">
        <!-- Theme Switcher Dropdown -->
        <div class="dropdown dropdown-end">
          <button tabindex="0" class="btn btn-ghost btn-sm btn-square rounded-xl" aria-label="Ganti Tema">
            <SunMoon class="size-4.5 text-base-content/70" />
          </button>
          <ul tabindex="-1" class="dropdown-content menu bg-base-100 rounded-2xl z-50 w-44 p-2 shadow-xl border border-base-200 mt-2">
            <li>
              <button 
                class="flex items-center justify-between rounded-xl py-2"
                :class="{ 'active': currentTheme === 'light' }"
                @click="setTheme('light')"
              >
                <span class="flex items-center gap-2 text-xs font-medium">
                  <Sun class="size-3.5 text-warning" /> Terang
                </span>
              </button>
            </li>
            <li>
              <button 
                class="flex items-center justify-between rounded-xl py-2"
                :class="{ 'active': currentTheme === 'night' }"
                @click="setTheme('night')"
              >
                <span class="flex items-center gap-2 text-xs font-medium">
                  <Moon class="size-3.5 text-brand-orange" /> Gelap
                </span>
              </button>
            </li>
            <li>
              <button 
                class="flex items-center justify-between rounded-xl py-2"
                :class="{ 'active': currentTheme === 'system' }"
                @click="setTheme('system')"
              >
                <span class="flex items-center gap-2 text-xs font-medium">
                  <Laptop class="size-3.5 text-base-content/70" /> Otomatis
                </span>
              </button>
            </li>
          </ul>
        </div>

        <!-- CTA WhatsApp Button (Orange Brand Accent) -->
        <a 
          :href="createWaLink()" 
          target="_blank" 
          rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white bg-brand-orange hover:brightness-110 shadow-sm transition-all"
        >
          <PhoneCall class="size-4" />
          Hubungi Kami
        </a>

        <!-- Mobile Drawer Toggle -->
        <button 
          class="md:hidden btn btn-ghost btn-sm btn-square rounded-xl"
          @click="isMobileOpen = !isMobileOpen"
          aria-label="Toggle Menu"
        >
          <X v-if="isMobileOpen" class="size-5" />
          <MenuIcon v-else class="size-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div 
      v-if="isMobileOpen" 
      class="md:hidden border-t border-base-200 bg-base-100 px-4 pt-3 pb-6 shadow-xl transition-all"
    >
      <div class="flex flex-col gap-1.5 mb-4">
        <NuxtLink 
          v-for="item in publicMenus" 
          :key="item.path" 
          :to="item.path"
          class="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors"
          :class="route.path === item.path ? 'bg-base-200 text-primary font-bold border border-base-300/70' : 'text-base-content/80 hover:bg-base-200'"
          @click="closeMobileMenu"
        >
          <span>{{ item.title }}</span>
          <ChevronRight class="size-4 text-base-content/40" />
        </NuxtLink>
      </div>
      <div class="pt-2 border-t border-base-200">
        <a 
          :href="createWaLink()" 
          target="_blank" 
          rel="noopener noreferrer"
          class="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white bg-brand-orange shadow-md"
          @click="closeMobileMenu"
        >
          <PhoneCall class="size-4" />
          Hubungi Kami (WhatsApp)
        </a>
      </div>
    </div>
  </header>
</template>

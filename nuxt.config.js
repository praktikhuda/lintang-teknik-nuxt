// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  devServer: {
    port: 3001,
    host: '0.0.0.0',
  },
  runtimeConfig: {
    public: {
      authMode: process.env.NUXT_PUBLIC_AUTH_MODE || "sso",
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "http://127.0.0.1:8453",
      ssoLoginUrl: process.env.NUXT_PUBLIC_SSO_LOGIN_URL || "http://localhost:3000",
      appUrl: process.env.NUXT_PUBLIC_APP_URL || "https://lintang-teknik.praktik.web.id",
    },
  },
  app: {
    head: {
      title: "Lintang Teknik - Jasa Perawatan AC Ahli dan Bergaransi di Jogja",
      htmlAttrs: {
        lang: "id",
        "data-theme": "light",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Jasa service, cuci, perbaikan, bongkar pasang, dan isi freon AC panggilan bergaransi untuk wilayah Yogyakarta, Sleman, dan Bantul.",
        },
        {
          name: "keywords",
          content:
            "Service AC Jogja, Cuci AC Sleman, Perbaikan AC Bantul, Bongkar Pasang AC, Isi Freon AC, Lintang Teknik, Service AC Panggilan Jogja",
        },
        { name: "author", content: "Lintang Teknik" },
        { name: "google-site-verification", content: "google565735b6c37b8daa" },
        { name: "google-site-verification", content: "Ofu8Q4IW3l9G2e_yi_qw4qazmrOgedF5oaxFPqw_bGM" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
        { name: "geo.region", content: "ID-YO" },
        { name: "geo.placename", content: "Yogyakarta" },
        { name: "theme-color", content: "#c2410c" },
        
        // OpenGraph / Facebook
        {
          property: "og:site_name",
          content: "Lintang Teknik",
        },
        {
          property: "og:title",
          content: "Lintang Teknik - Jasa Perawatan AC Ahli dan Bergaransi di Jogja",
        },
        {
          property: "og:description",
          content:
            "Jasa service, cuci, perbaikan, bongkar pasang, dan isi freon AC panggilan bergaransi untuk wilayah Yogyakarta, Sleman, dan Bantul.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://lintang-teknik.praktik.web.id" },
        { property: "og:locale", content: "id_ID" },
        {
          property: "og:image",
          content: "https://lintang-teknik.praktik.web.id/images/logo-lintang-teknik.webp",
        },
        {
          property: "og:image:alt",
          content: "Logo resmi Lintang Teknik",
        },

        // Twitter Card
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "Lintang Teknik - Jasa Perawatan AC Ahli dan Bergaransi di Jogja",
        },
        {
          name: "twitter:description",
          content:
            "Jasa service, cuci, perbaikan, bongkar pasang, dan isi freon AC panggilan bergaransi untuk wilayah Yogyakarta, Sleman, dan Bantul.",
        },
        {
          name: "twitter:image",
          content: "https://lintang-teknik.praktik.web.id/images/logo-lintang-teknik.webp",
        },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
    },
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["~/assets/css/main.css"],


  nitro: {
    prerender: {
      routes: [
        // AUTO-PRERENDER-START (dikelola /opt/data/pipelines/sync_prerender.py — jangan edit manual)
        "/",
        "/profil",
        "/daftar-layanan",
        "/daftar-layanan/service-cuci",
        "/daftar-layanan/pengecekan-ac",
        "/daftar-layanan/perbaikan-ac",
        "/daftar-layanan/bongkar-pasang",
        "/daftar-layanan/isi-freon",
        "/daftar-layanan/service-besar",
        "/faq",
        "/produk",
        "/produk/ac-panasonic-3-4-pk",
        "/artikel",
        "/artikel/remote-ac-tidak-merespons",
        "/artikel/ac-rumah-nyala-mati-sendiri",
        "/artikel/ac-mengeluarkan-debu-dari-kisi-kisi",
        "/artikel/ac-bau-gosong-mcb-turun",
        "/artikel/ac-rumah-kurang-dingin-saat-cuaca-panas",
        "/artikel/penyebab-ac-berisik-saat-dinyalakan",
        "/artikel/penyebab-kebakaran-charger-hp-di-rumah",
        "/artikel/stabilizer-ac-kulkas-rumah-perlu-atau-tidak",
        "/artikel/kulkas-dingin-tapi-sayuran-cepat-layu",
        "/artikel/ac-sering-mati-sendiri-kompresor-tidak-menyala",
        "/artikel/penyebab-ac-bau-apek-cara-mengatasi",
        "/artikel/bahaya-sengatan-listrik-mesin-cuci-area-basah-grounding",
        "/artikel/cara-membuat-rumah-sejuk-tanpa-ac",
        "/artikel/barang-yang-tidak-boleh-masuk-mesin-pengering",
        "/artikel/jenis-freon-ac-rumah-beda-r22-r32-r410a",
        "/artikel/cara-memilih-ac-hemat-listrik-untuk-rumah",
        "/artikel/kabel-ekstensi-aman-untuk-ac-dan-kulkas",
        "/artikel/cara-melindungi-ac-dan-kulkas-saat-listrik-padam",
        "/artikel/tips-memilih-water-heater-hemat-listrik-dan-aman",
        "/artikel/jadwal-cuci-ac-rumah-kapan-waktu-tepat",
        "/artikel/kipas-angin-dipakai-24-jam-cepat-rusak",
        "/artikel/cara-merawat-mesin-cuci-agar-tidak-cepat-rusak",
        "/artikel/kulkas-tidak-dingin-penyebab-dan-cara-mengatasi",
        "/artikel/mcb-sering-turun-beban-berlebih-korsleting",
        "/artikel/suhu-ac-ideal-hemat-listrik-cara-mengatur-ac-di-rumah",
        "/artikel/tanda-instalasi-listrik-rumah-bermasalah"
        // AUTO-PRERENDER-END
      ]
    }
  },
});

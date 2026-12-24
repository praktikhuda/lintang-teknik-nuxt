import {
  LayoutDashboard,
  Layers,
  UserCheck,
  Globe,
} from 'lucide-vue-next';

export const publicMenus = [
  { title: 'Beranda', path: '/' },
  { title: 'Profil', path: '/profil' },
  { title: 'Daftar Layanan', path: '/daftar-layanan' },
  { title: 'Produk', path: '/produk' },
  { title: 'Artikel', path: '/artikel' },
  { title: 'FAQ', path: '/faq' },
];

export const contactInfo = {
  phone: '0897-5086-437',
  phoneDisplay: '0897 5086 437',
  whatsappNumber: '628975086437',
  operationalHours: '08.00 - 16.00 WIB',
  defaultWaMessage: 'Halo Lintang Teknik, saya ingin tanya jadwal dan biaya perawatan AC. Bisa bantu informasikan slot yang tersedia?',
};

export const createWaLink = (message = '') => {
  const text = message || contactInfo.defaultWaMessage;
  return `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

export const sidebarMenus = [
  {
    category: 'Menu Utama',
    items: [
      {
        title: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
        badge: null,
      },
      {
        title: 'Data Layanan',
        path: '/dashboard/data',
        icon: Layers,
        badge: 'CRUD',
      },
    ],
  },
  {
    category: 'Akun & Publik',
    items: [
      {
        title: 'Profil Pengguna',
        path: '/dashboard/profile',
        icon: UserCheck,
        badge: null,
      },
      {
        title: 'Landing Page',
        path: '/',
        icon: Globe,
        badge: 'Web',
      },
    ],
  },
];

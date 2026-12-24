<script setup>
import { ref } from 'vue';
import { Share2, Check } from 'lucide-vue-next';
import { notify } from '~/utils/Notify';

const props = defineProps({
  title: {
    type: String,
    default: 'Lintang Teknik',
  },
  text: {
    type: String,
    default: '',
  },
  url: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: 'Bagikan',
  },
  size: {
    type: String,
    default: 'sm',
  },
  variant: {
    type: String,
    default: 'outline',
  },
  block: {
    type: Boolean,
    default: false,
  },
  iconOnly: {
    type: Boolean,
    default: false,
  },
});

const isCopied = ref(false);

const handleShare = async () => {
  const targetUrl = props.url || (typeof window !== 'undefined' ? window.location.href : '');
  const shareData = {
    title: props.title,
    text: props.text || props.title,
    url: targetUrl,
  };

  // 1. Coba Native Web Share API (Mobile Android & iOS)
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    let canShare = true;
    if (typeof navigator.canShare === 'function') {
      try {
        canShare = navigator.canShare(shareData);
      } catch {
        canShare = false;
      }
    }

    if (canShare) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
      }
    }
  }

  // 2. Fallback: Clipboard API
  let copied = false;
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(targetUrl);
      copied = true;
    } catch {
      copied = false;
    }
  }

  // 3. Fallback: Legacy execCommand
  if (!copied && typeof document !== 'undefined') {
    try {
      const el = document.createElement('textarea');
      el.value = targetUrl;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      copied = document.execCommand('copy');
      document.body.removeChild(el);
    } catch {
      copied = false;
    }
  }

  if (copied) {
    isCopied.value = true;
    notify.success('Tautan Disalin!', 'Tautan telah disalin ke papan klip.');
    setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  } else {
    notify.error('Gagal Menyalin', 'Silakan salin tautan langsung dari bilah alamat browser.');
  }
};
</script>

<template>
  <button
    type=button
    class="btn rounded-xl transition-all select-none cursor-pointer"
    :class="[
      size === 'xs' ? 'btn-xs' : size === 'sm' ? 'btn-sm' : 'btn-md',
      variant === 'ghost'
        ? 'btn-ghost text-base-content/80 hover:text-primary hover:bg-base-200'
        : 'btn-outline border-base-300 text-base-content hover:border-primary hover:text-primary hover:bg-base-200/50',
      block ? 'btn-block' : '',
      iconOnly ? 'btn-circle' : 'gap-2',
      isCopied ? 'border-success text-success' : '',
    ]"
    :title="label"
    :aria-label="label"
    @click="handleShare"
  >
    <component
      :is="isCopied ? Check : Share2"
      :class="[
        size === 'xs' ? 'size-3.5' : size === 'sm' ? 'size-4' : 'size-5',
        isCopied ? 'text-success' : '',
      ]"
    />
    <span v-if="!iconOnly">
      {{ isCopied ? 'Tersalin!' : label }}
    </span>
  </button>
</template>

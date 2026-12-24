<script setup>
// Tambah akhiran merek hanya bila judul halaman belum memuatnya (hindari judul ganda).
useHead({
  titleTemplate: (t) => (!t || t.includes('Lintang Teknik') ? t : `${t} · Lintang Teknik`),
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ToastNotification />
    <ConfirmModal />
  </div>
</template>

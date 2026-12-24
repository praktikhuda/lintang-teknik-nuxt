<template>
  <div class="min-h-screen bg-base-200 text-base-content flex flex-col selection:bg-primary selection:text-white">
    <NavbarPublic />
    <main class="flex-1">
      <slot />
    </main>
    <FooterPublic />
  </div>
</template>

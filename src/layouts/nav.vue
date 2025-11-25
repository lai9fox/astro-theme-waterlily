<template>
  <nav :class="dropdownMenu ? 'flex flex-col gap-2 responsive-width py-4!' : 'hidden md:flex gap-4 items-center'">
    <a
      v-for="link in site.navLinks"
      :key="link.url"
      :class="[
        'font-400 text-wl-secondary-black hover:text-wl-primary-black transition-all',
        dropdownMenu ? 'text-base p-2 hover:bg-wl-hover-foreground rounded-lg' : 'text-sm',
      ]"
      :href="`${ baseURL }${ link.url }`.replace(/\/+/g, '/')"
    >
      {{ link.name }}
    </a>
  </nav>
</template>

<script setup>
import site from '@/theme.config';

defineProps({ dropdownMenu: Boolean });

const baseURL = import.meta.env.BASE_URL;
</script>

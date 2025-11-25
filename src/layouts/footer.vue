<template>
  <footer class="h-34 border-t-wl-light-gray border-t">
    <div class="h-full flex flex-col justify-between items-center responsive-width">
      <div class="flex gap-4">
        <a v-for="link in site.socialLinks" :key="link.name" :href="link.url"><Icon :name="link.name" /></a>
      </div>
      <div class="text-wl-secondary-black">
        © 2025 - {{ year }} {{ site.title }}
      </div>
    </div>
  </footer>
</template>

<script setup>
import dayjs from 'dayjs';
import site from '@/theme.config';
import Icon from '@/components/icon/index.vue';
const year = dayjs().year();
</script>

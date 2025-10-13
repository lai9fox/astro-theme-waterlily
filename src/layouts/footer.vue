<template>
  <footer class="h-34 border-t-wl-light-gray border-t">
    <div class="h-full flex flex-col justify-between items-center responsive-width">
      <div class="flex gap-4">
        <div
          v-for="link in site.socialLinks"
          :key="link.name"
          class="p-2.5 cursor-pointer rounded-lg hover:bg-wl-hover-foreground transition-colors"
        >
          <a :href="link.url"><component :is="IconMap[link.name]" class="w-4 h-4" /></a>
        </div>
      </div>
      <div class="text-wl-secondary-black">
        © 2025 - {{ currentYear }} {{ site.title }}.
      </div>
    </div>
  </footer>
</template>

<script setup>
import site from '../config.js';
import { Github, Mail, Rss } from 'lucide-vue-next';
const IconMap = {
  github: Github,
  mail: Mail,
  rss: Rss,
};
const currentYear = new Date().getFullYear();
</script>

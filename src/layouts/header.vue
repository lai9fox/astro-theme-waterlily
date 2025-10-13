<template>
  <header class="sticky top-0 z-50 h-16 w-full border-b border-b-wl-light-gray">
    <div class="flex h-full items-center justify-between responsive-width py-0!">
      <div class="text-wl-primary-black text-lg font-700 flex-shrink-0">
        <a :href="baseURL">{{ site.title }}</a>
      </div>

      <div class="hidden md:flex gap-4 items-center">
        <div
          v-for="link in site.navLinks"
          :key="link.url"
          class="text-sm font-400 text-wl-secondary-black hover:text-wl-primary-black transition-colors"
        >
          <a :href="`${ baseURL }${ link.url }`.replace(/\/+/g, '/')">{{ link.name }}</a>
        </div>
      </div>

      <div class="flex gap-1 items-center">
        <div class="icon-container">
          <Search class="icon" />
        </div>
        <div class="icon-container" @click="changeTheme">
          <Sun v-if="theme === 'light'" class="icon" />
          <Moon v-else class="icon" />
        </div>
        <div class="md:hidden icon-container">
          <Menu class="icon" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import site from '../config.js';
import { Search, Moon, Sun, Menu } from 'lucide-vue-next';
import { ref, onMounted } from 'vue';

const baseURL = import.meta.env.BASE_URL;

const theme = ref(site.theme);

const THEME_ENUM = { light: 'light', dark: 'dark' };

const updateHtmlTheme = () => {
  theme.value === THEME_ENUM.dark
    ? document.documentElement.classList.add('dark')
    : document.documentElement.classList.remove('dark');
};

const writeThemeCache = () => {
  localStorage.setItem('theme', theme.value);
};

const changeTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  updateHtmlTheme();
  writeThemeCache();
};

onMounted(() => {
  const cachedTheme = localStorage.getItem('theme');
  if (cachedTheme) {
    theme.value = cachedTheme;
    updateHtmlTheme();
  }
});
</script>

<style scoped>
@reference "../styles/global.css";

.icon {
  @apply h-4 w-4;
}

.icon-container {
  @apply cursor-pointer rounded-lg hover:bg-wl-hover-foreground transition-colors p-2;
}
</style>

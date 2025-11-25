<template>
  <header class="sticky top-0 z-1 h-16 w-full border-b border-b-wl-light-gray">
    <div class="flex h-full items-center justify-between responsive-width py-0!">
      <div class="text-wl-primary-black text-lg font-700 flex-shrink-0">
        <a :href="baseURL">{{ site.title }}</a>
      </div>
      <Nav />
      <div class="flex gap-1 items-center">
        <Icon name="search" @click="searchOpen = true" />
        <Icon :name="theme === THEME_ENUM.LIGHT ? 'sun' : 'moon'" @click="changeTheme" />
        <Icon class="md:hidden" :name="dropdownMenuOpen ? 'close' : 'menu'" @click="dropdownMenuOpen = !dropdownMenuOpen" />
      </div>
    </div>
    <Search v-model:open="searchOpen" client:only="vue" />
    <Transition
      @enter="onEnter"
      @after-enter="onAfterEnter"
      @leave="onLeave"
      @after-leave="onAfterLeave"
    >
      <div
        v-if="dropdownMenuOpen"
        ref="dropdownRef"
        class="absolute left-0 right-0 top-[calc(100%+1px)] border-b border-b-wl-light-gray"
      >
        <Nav dropdown-menu />
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Icon from '@/components/icon/index.vue';
import { THEME_ENUM } from '@/const';
import site from '@/theme.config';
import ls from '@/utils/localStorage';
import Nav from './nav.vue';
import Search from './search.vue';

const baseURL = import.meta.env.BASE_URL;

const theme = ref(site.theme);
const dropdownMenuOpen = ref(false);
const dropdownRef = ref(null);
const searchOpen = ref(false);

function updateHtmlTheme() {
  theme.value === THEME_ENUM.DARK
    ? document.documentElement.classList.add(THEME_ENUM.DARK)
    : document.documentElement.classList.remove(THEME_ENUM.DARK);
}

function changeTheme() {
  theme.value = theme.value === THEME_ENUM.LIGHT ? THEME_ENUM.DARK : THEME_ENUM.LIGHT;
  updateHtmlTheme();
  ls.setItem('theme', theme.value);
}

onMounted(() => {
  const cachedTheme = ls.getItem('theme');
  if (cachedTheme) {
    theme.value = cachedTheme;
    updateHtmlTheme();
  }
  document.addEventListener('pointerdown', handleClickOutside, true);
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleClickOutside, true);
  window.removeEventListener('resize', handleResize);
});

function handleClickOutside(e) {
  if (!dropdownMenuOpen.value) return;
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    dropdownMenuOpen.value = false;
  }
}

function handleResize() {
  if (window.innerWidth >= 768 && dropdownMenuOpen.value) {
    dropdownMenuOpen.value = false;
  }
}

function onEnter(el) {
  el.style.height = '0px';
  el.style.opacity = '0';
  el.style.overflow = 'hidden';
  void el.offsetHeight;
  const target = el.scrollHeight;
  el.style.transition = 'height 300ms ease, opacity 300ms ease';
  el.style.height = `${ target }px`;
  el.style.opacity = '1';
}

function onAfterEnter(el) {
  el.style.height = '';
  el.style.opacity = '';
  el.style.transition = '';
  el.style.overflow = '';
}

function onLeave(el) {
  el.style.overflow = 'hidden';
  el.style.height = `${ el.scrollHeight }px`;
  el.style.opacity = '1';
  void el.offsetHeight;
  el.style.transition = 'height 300ms ease, opacity 300ms ease';
  el.style.height = '0px';
  el.style.opacity = '0';
}

function onAfterLeave(el) {
  el.style.height = '';
  el.style.opacity = '';
  el.style.transition = '';
  el.style.overflow = '';
}
</script>

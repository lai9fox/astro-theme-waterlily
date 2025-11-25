<template>
  <div class="p-6">
    <div>{{ props.title }}</div>
    <div>{{ props.excerpt }}</div>
    <div>{{ props.tags }}</div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  excerpt: String,
  category: String,
  tags: Array,
  date: String,
});
</script>

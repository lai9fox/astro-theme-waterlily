<!-- eslint-disable vue/no-v-html -->
<template>
  <span
    class="cursor-pointer rounded-lg hover:bg-wl-hover-foreground transition-colors p-2.5 inline-block"
    v-html="icon"
  />
</template>

<script setup>
import { ref, watch } from 'vue';
import { optimize } from 'svgo/browser';
import collection from './assets/index.js';

const props = defineProps({
  name: {
    type: String,
    required: true,
  },

  fill: {
    type: String,
    default: '',
  },

  size: {
    type: [Number, String],
    default: 16,
  },
});

const icon = ref('');

watch(() => props.name, async (iconName) => {
  const raw = collection[iconName];
  const { size, fill } = props;

  let inlineStyle = `width: ${ size }px; height: ${ size }px;`;
  if (fill) inlineStyle += ` color: ${ fill };`;

  icon.value = optimize(raw, { plugins: [
    {
      name: 'addAttributesToSVGElement',
      params: {
        attributes: [{ style: inlineStyle }],
      },
    },
  ] },
  ).data;
}, { immediate: true });
</script>

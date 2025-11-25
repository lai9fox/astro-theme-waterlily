import { optimize } from 'svgo/browser';

const modules = import.meta.glob('./*.svg', {
  import: 'default',
  query: '?raw',
  eager: true,
});

const collection = {};

Object.entries(modules).forEach(([key, module]) => {
  const name = key.slice(2, key.lastIndexOf('.'));
  collection[name] = optimize(module, {
    plugins: [
      {
        name: 'removeAttrs',
        params: {
          attrs: 'svg:(class|stroke-width|stroke-linecap|stroke-linejoin)',
        },
      },
      {
        name: 'addAttributesToSVGElement',
        params: {
          attributes: [
            { 'stroke-width': '2' },
            { 'stroke-linecap': 'round' },
            { 'stroke-linejoin': 'round' },
          ],
        },
      },
    ],
  }).data;
});

export default collection;

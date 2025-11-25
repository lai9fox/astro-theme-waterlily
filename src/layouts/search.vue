<template>
  <div>
    <Teleport v-if="isMounted" to="body">
      <Transition
        enter-active-class="transition-opacity duration-200 ease-out"
        leave-active-class="transition-opacity duration-150 ease-in"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="open"
          class="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm px-4 pt-20 md:pt-32"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-modal-title"
          @pointerdown.self="close"
        >
          <Transition
            enter-active-class="transition-all duration-200 ease-out"
            leave-active-class="transition-all duration-150 ease-in"
            enter-from-class="scale-95 opacity-0 -translate-y-4"
            enter-to-class="scale-100 opacity-100 translate-y-0"
            leave-from-class="scale-100 opacity-100 translate-y-0"
            leave-to-class="scale-95 opacity-0 -translate-y-4"
          >
            <div
              v-if="open"
              class="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-lg shadow-2xl overflow-hidden"
            >
              <div class="flex items-center gap-3 px-4 py-4 border-b border-wl-light-gray">
                <Icon name="search" class="flex-shrink-0 text-wl-secondary-black" />
                <input
                  id="search-modal-title"
                  ref="searchInputRef"
                  v-model="searchQuery"
                  type="text"
                  placeholder="搜索文章标题、内容、标签..."
                  aria-label="搜索文章标题、内容、标签"
                  class="flex-1 bg-transparent text-wl-primary-black dark:text-white placeholder:text-wl-secondary-black outline-none text-base"
                  @keydown.down.prevent="navigateDown"
                  @keydown.up.prevent="navigateUp"
                  @keydown.enter.prevent="selectCurrent"
                  @keydown.esc="close"
                >
                <kbd class="hidden md:inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded">ESC</kbd>
              </div>

              <div ref="searchResultsContainerRef" class="max-h-96 overflow-y-auto">
                <div v-if="debouncedQuery && filteredArticles.length === 0" class="px-4 py-12 text-center">
                  <p class="text-wl-secondary-black">
                    未找到相关文章
                  </p>
                </div>

                <div v-else-if="debouncedQuery && filteredArticles.length > 0" class="py-2">
                  <a
                    v-for="(article, index) in filteredArticles"
                    :key="article.id"
                    :href="getArticleUrl(article)"
                    :class="[
                      'article-item block px-4 py-3 transition-colors',
                      selectedIndex === index
                        ? 'bg-wl-hover-foreground dark:bg-gray-700'
                        : 'hover:bg-wl-hover-foreground dark:hover:bg-gray-700',
                    ]"
                    :aria-current="selectedIndex === index ? 'true' : undefined"
                    @pointerenter="selectedIndex = index"
                    @click="close"
                  >
                    <div class="flex items-start gap-3">
                      <div class="flex-1 min-w-0">
                        <h3 class="text-sm font-500 text-wl-primary-black dark:text-white truncate">
                          {{ article.data.title }}
                        </h3>
                        <p v-if="article.data.excerpt" class="mt-1 text-xs text-wl-secondary-black line-clamp-2">
                          {{ article.data.excerpt }}
                        </p>
                        <div class="flex items-center gap-2 mt-2">
                          <span v-if="article.data.category" class="text-xs text-wl-secondary-black">{{ article.data.category }}</span>
                          <span v-if="article.data.date" class="text-xs text-wl-secondary-black">{{ article.data.date }}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>

                <div v-else class="px-4 py-8">
                  <p class="text-sm text-wl-secondary-black mb-3">
                    快速搜索
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <button
                      v-for="tag in popularTags"
                      :key="tag"
                      class="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-wl-primary-black dark:text-white rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      @click="searchQuery = tag"
                    >
                      {{ tag }}
                    </button>
                  </div>
                </div>
              </div>

              <div class="px-4 py-2 border-t border-wl-light-gray bg-gray-50 dark:bg-gray-900">
                <div class="flex items-center justify-between text-xs text-wl-secondary-black">
                  <div class="flex items-center gap-4">
                    <span class="hidden md:inline"><kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-800 rounded">↑↓</kbd> 导航</span>
                    <span class="hidden md:inline"><kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-800 rounded">Enter</kbd> 选择</span>
                  </div>
                  <span v-if="filteredArticles.length > 0" role="status">找到 {{ filteredArticles.length }} 篇文章</span>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import Icon from '@/components/icon/index.vue';

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  articles: {
    type: Array,
    default: () => [],
  },
});

const open = defineModel('open', { type: Boolean });
const searchQuery = ref('');
// 1. 性能优化：引入防抖查询字符串
const debouncedQuery = ref('');
const selectedIndex = ref(0);
const searchInputRef = ref(null);
// 2. UX 优化：搜索结果容器引用
const searchResultsContainerRef = ref(null);
const isMounted = ref(false);

const baseURL = import.meta.env.BASE_URL;

// 热门标签
const popularTags = computed(() => {
  const tags = new Set();
  props.articles.forEach(article => {
    article.data.tags?.forEach(tag => tags.add(tag));
  });
  return Array.from(tags).slice(0, 6);
});

// 过滤文章 - 现在依赖于 debouncedQuery
const filteredArticles = computed(() => {
  if (!debouncedQuery.value.trim()) return [];

  const query = debouncedQuery.value.toLowerCase().trim();

  return props.articles
    .filter(article => {
      // 过滤草稿
      if (article.data.draft) return false;

      // 搜索标题、摘要、标签、分类
      const searchFields = [
        article.data.title,
        article.data.excerpt,
        article.data.category,
        ...(article.data.tags || []),
      ];

      return searchFields.some(field =>
        field?.toLowerCase().includes(query),
      );
    })
    .slice(0, 10); // 限制结果数量
});

// 获取文章 URL
function getArticleUrl(article) {
  return `${ baseURL }articles/${ article.id }/`.replace(/\/+/g, '/');
}

// 键盘导航
function navigateDown() {
  if (filteredArticles.value.length === 0) return;

  if (selectedIndex.value < filteredArticles.value.length - 1) {
    selectedIndex.value++;
  }
  // 2. UX 优化：确保选中项可见
  scrollSelectedIntoView();
}

function navigateUp() {
  if (filteredArticles.value.length === 0) return;

  if (selectedIndex.value > 0) {
    selectedIndex.value--;
  }
  // 2. UX 优化：确保选中项可见
  scrollSelectedIntoView();
}

// 2. UX 优化：滚动选中项到视图内
function scrollSelectedIntoView() {
  if (!searchResultsContainerRef.value) return;

  // 延时执行确保 DOM 已经更新
  setTimeout(() => {
    const selectedElement = searchResultsContainerRef.value.querySelector('.article-item.bg-wl-hover-foreground, .article-item.dark\\:bg-gray-700');
    if (selectedElement) {
      selectedElement.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
      });
    }
  }, 0);
}

function selectCurrent() {
  if (filteredArticles.value[selectedIndex.value]) {
    const url = getArticleUrl(filteredArticles.value[selectedIndex.value]);
    window.location.href = url;
  }
}

function close() {
  open.value = false;
  searchQuery.value = '';
  selectedIndex.value = 0;
}

// 1. 性能优化：添加 Debounce 逻辑
let debounceTimer = null;
watch(searchQuery, (newQuery) => {
  selectedIndex.value = 0; // 任何新输入都重置选中索引

  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  debounceTimer = setTimeout(() => {
    debouncedQuery.value = newQuery;
  }, 200); // 200ms 防抖时间
});

// 自动聚焦
watch(open, (newVal) => {
  if (newVal) {
    // 使用 requestAnimationFrame 比 setTimeout 更好，确保在下一帧 DOM 准备好时聚焦
    requestAnimationFrame(() => {
      searchInputRef.value?.focus();
    });
  }
});

// 键盘快捷键 Cmd+K / Ctrl+K
function handleKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    open.value = true;
  }
}

onMounted(() => {
  isMounted.value = true;
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown);
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }
});

// 暴露方法给父组件
defineExpose({ open, close });
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
</style>

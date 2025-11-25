# 搜索弹窗组件使用说明

## 功能特性

✨ **已实现的功能：**
- 全文搜索（标题、摘要、标签、分类）
- 键盘快捷键 `Cmd/Ctrl + K` 打开搜索
- 键盘导航（↑↓ 选择，Enter 确认，ESC 关闭）
- 点击遮罩层关闭
- 实时搜索结果
- 热门标签快速搜索
- 响应式设计
- 深色模式支持
- 平滑动画效果
- 自动聚焦输入框

## 在 Astro 页面中使用

### 方法 1：在 Layout 中集成（推荐）

修改 `src/layouts/index.astro`：

```astro
---
import Header from './header.vue';
import Footer from './footer.vue';
import Search from './saerch.vue';
import { getCollection } from 'astro:content';

// 获取所有文章
const articles = await getCollection('articles');
---

<html lang="zh-CN">
  <head>
    <!-- ... -->
  </head>
  <body>
    <Header client:load />
    <main>
      <slot />
    </main>
    <Footer />
    
    <!-- 搜索弹窗 -->
    <Search client:only="vue" articles={articles} />
  </body>
</html>
```

### 方法 2：在特定页面中使用

在任何 `.astro` 页面中：

```astro
---
import Search from '../layouts/saerch.vue';
import { getCollection } from 'astro:content';

const articles = await getCollection('articles');
---

<Search client:only="vue" articles={articles} />
```

## 在 Header 中添加搜索按钮

修改 `src/layouts/header.vue`，添加点击事件：

```vue
<template>
  <header ref="headerRef" class="...">
    <div class="...">
      <!-- ... -->
      <div class="flex gap-1 items-center">
        <!-- 搜索按钮 -->
        <Icon name="search" @click="openSearch" class="cursor-pointer" />
        <!-- ... -->
      </div>
    </div>
  </header>
</template>

<script setup>
// 定义 emits
const emit = defineEmits(['open-search']);

function openSearch() {
  emit('open-search');
}
</script>
```

然后在布局文件中监听事件：

```astro
---
import { getCollection } from 'astro:content';
const articles = await getCollection('articles');
---

<Header client:load id="header" />
<Search client:only="vue" articles={articles} id="search" />

<script>
  // 连接 Header 和 Search 组件
  const header = document.getElementById('header');
  const search = document.getElementById('search');
  
  if (header && search) {
    header.addEventListener('open-search', () => {
      search.__vueParentComponent?.exposed?.open();
    });
  }
</script>
```

## 键盘快捷键

- `Cmd + K` (Mac) 或 `Ctrl + K` (Windows/Linux): 打开搜索
- `↑` / `↓`: 在结果中导航
- `Enter`: 打开选中的文章
- `ESC`: 关闭搜索弹窗

## 样式定制

搜索组件使用了项目的设计系统，支持：
- 自定义颜色（通过 Tailwind 的颜色变量）
- 深色模式自动适配
- 响应式布局

如需修改样式，可以调整组件中的 Tailwind 类名。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| articles | Array | [] | 文章数据数组，从 `getCollection('articles')` 获取 |

## 暴露的方法

| 方法 | 说明 |
|------|------|
| open() | 打开搜索弹窗 |
| close() | 关闭搜索弹窗 |

## 注意事项

1. **客户端渲染**：搜索组件需要使用 `client:only="vue"` 或 `client:load` 指令
2. **文章数据**：需要从 Astro 的 content collection 获取文章数据并传递给组件
3. **草稿过滤**：组件会自动过滤 `draft: true` 的文章
4. **结果限制**：默认最多显示 10 条搜索结果

## 示例：完整集成

```astro
---
// src/layouts/index.astro
import Header from './header.vue';
import Search from './saerch.vue';
import { getCollection } from 'astro:content';

const articles = await getCollection('articles');
---

<!DOCTYPE html>
<html>
  <body>
    <Header client:load />
    <main>
      <slot />
    </main>
    <Search client:only="vue" articles={articles} />
  </body>
</html>
```

现在用户可以：
1. 按 `Cmd/Ctrl + K` 打开搜索
2. 输入关键词搜索文章
3. 使用键盘或鼠标选择结果
4. 按 `ESC` 或点击外部关闭搜索

## 进一步优化建议

如果需要更强大的搜索功能，可以考虑：
1. 集成 Fuse.js 进行模糊搜索
2. 添加搜索历史记录
3. 支持搜索正文内容（需要传递 `body` 数据）
4. 添加搜索结果高亮显示
5. 支持正则表达式搜索

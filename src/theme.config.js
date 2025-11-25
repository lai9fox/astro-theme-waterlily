// 使用相对路径而非别名，避免在 Astro 配置加载阶段（Node 环境）解析失败
import { THEME_ENUM } from './const/index.js';

export default {
  // 站点标题
  title: '测试名称',
  // 站点baseURL
  base: 'astro-theme-waterlily',
  // 站点主题，可选 THEME_ENUM.LIGHT 或 THEME_ENUM.DARK，默认为 THEME_ENUM.LIGHT
  theme: THEME_ENUM.LIGHT,
  // 导航链接
  navLinks: [
    { name: '首页', url: '/' },
    { name: '分类', url: '/category/' },
    { name: '标签', url: '/tags/' },
    { name: '归档', url: '/archive/' },
  ],
  // 联系
  socialLinks: [
    { name: 'github', url: 'https://github.com/yourusername' },
    { name: 'mail', url: 'mailto:youremail@example.com' },
    { name: 'rss', url: 'https://yourwebsite.com/rss.xml' },
  ],
};

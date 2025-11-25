/**
 * 从 Markdown 内容中提取摘要
 * @param {string} content - Markdown 正文内容
 * @param {number} maxLength - 最大字符数，默认 150
 * @returns {string} 摘要文本
 */
export function extractExcerpt(content, maxLength = 150) {
  // 移除 Markdown 语法
  let text = content
    .replace(/^#{1,6}\s+/gm, '') // 移除标题
    .replace(/\*\*(.+?)\*\*/g, '$1') // 移除粗体
    .replace(/\*(.+?)\*/g, '$1') // 移除斜体
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // 移除链接
    .replace(/`(.+?)`/g, '$1') // 移除行内代码
    .replace(/```[\s\S]*?```/g, '') // 移除代码块
    .replace(/\|.+\|/g, '') // 移除表格
    .replace(/^[->*+]\s+/gm, '') // 移除列表标记
    .replace(/^\s*---\s*$/gm, '') // 移除分隔线
    .replace(/\n\n+/g, ' ') // 多个换行替换为空格
    .trim();

  // 截取指定长度
  if (text.length > maxLength) {
    text = `${ text.substring(0, maxLength).trim() }...`;
  }

  return text;
}

/**
 * 从 Markdown 内容中提取第一段作为摘要
 * @param {string} content - Markdown 正文内容
 * @returns {string} 第一段文本
 */
export function getFirstParagraph(content) {
  // 移除开头的标题和空行
  const paragraphs = content
    .replace(/^#{1,6}\s+.+$/gm, '')
    .split('\n\n')
    .filter(p => p.trim().length > 0);

  if (paragraphs.length > 0) {
    return extractExcerpt(paragraphs[0], 200);
  }

  return '';
}

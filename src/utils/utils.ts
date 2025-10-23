/**
 * 下载本地文件
 * @param filePath 文件地址（可以是相对路径或绝对路径）
 * @param fileName 可选，下载时使用的文件名。如果未提供，则从filePath中提取
 */
export function downloadLocalFile(filePath: string, fileName?: string): void {
  // 如果没有提供文件名，从路径中提取
  const downloadName = fileName || extractFileNameFromPath(filePath);

  const a = document.createElement("a");
  a.href = filePath;
  a.download = downloadName;
  a.style.display = "none"; // 隐藏元素

  document.body.appendChild(a);
  a.click();

  // 延迟移除以确保下载触发
  setTimeout(() => {
    document.body.removeChild(a);
    // 释放内存
    URL.revokeObjectURL(a.href);
  }, 100);
}

/**
 * 从文件路径中提取文件名
 * @param path 文件路径
 * @returns 提取的文件名
 */
function extractFileNameFromPath(path: string): string {
  // 处理URL查询参数和哈希
  const cleanPath = path.split(/[?#]/)[0];
  // 提取最后一部分作为文件名
  return cleanPath.substring(cleanPath.lastIndexOf("/") + 1);
}

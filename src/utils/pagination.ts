export function getPageNumbers(current: number, total: number): (number | null)[] {
  const start = Math.max(1, Math.min(current - 1, total - 2));
  const wanted = new Set([1, start, start + 1, start + 2, total]);
  const pages = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const result: (number | null)[] = [];
  pages.forEach((page, index) => {
    if (index > 0 && page - pages[index - 1] > 1) result.push(null);
    result.push(page);
  });
  return result;
}

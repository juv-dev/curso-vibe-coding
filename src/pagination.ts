export type PageItem = number | 'ellipsis'

const MAX_VISIBLE_PAGES = 7

export function getPageNumbers(currentPage: number, totalPages: number): PageItem[] {
  const pages: PageItem[] = []

  if (totalPages <= MAX_VISIBLE_PAGES) {
    for (let page = 1; page <= totalPages; page++) pages.push(page)
    return pages
  }

  pages.push(1)
  if (currentPage > 3) pages.push('ellipsis')
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)
  for (let page = start; page <= end; page++) pages.push(page)
  if (currentPage < totalPages - 2) pages.push('ellipsis')
  pages.push(totalPages)

  return pages
}

export const ITEMS_PER_PAGE = 6;

export function getPageNumber(
  value: string | string[] | undefined,
  totalPages: number,
) {
  const rawPage = Array.isArray(value) ? value[0] : value;

  if (!rawPage || !/^[1-9]\d*$/.test(rawPage)) {
    return 1;
  }

  const page = Number(rawPage);
  if (!Number.isSafeInteger(page)) {
    return 1;
  }

  return Math.min(page, Math.max(1, totalPages));
}

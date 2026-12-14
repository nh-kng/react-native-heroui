import { allComponents, introduction, isSamePage, pageOrder, type PageId } from './sidebar';

export function pagePath(page: PageId) {
  if (isSamePage(page, introduction)) return '/';
  if (isSamePage(page, allComponents)) return '/components';
  const slug = page.id.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return `/docs/${page.kind}/${slug}` as const;
}

const pagesByPath = new Map<string, PageId>(pageOrder.map((page) => [pagePath(page), page]));

export function pageAtPath(path: string) {
  return pagesByPath.get(path);
}

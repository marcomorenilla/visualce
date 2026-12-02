import { ARTICLE_COUNT } from '../data/articleConstants';

export type Route =
  | { kind: 'search' }
  | { kind: 'article'; number: number }
  | { kind: 'not-found' };

export function routeFromSearch(search: string): Route {
  const value = new URLSearchParams(search).get('articulo');
  if (value === null) return { kind: 'search' };

  if (!/^\d+$/.test(value)) return { kind: 'not-found' };
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > ARTICLE_COUNT) {
    return { kind: 'not-found' };
  }

  return { kind: 'article', number };
}

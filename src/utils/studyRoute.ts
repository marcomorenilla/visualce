import { ARTICLE_COUNT } from '../data/articleConstants';

export type Route =
  | { kind: 'home' }
  | { kind: 'article'; number: number }
  | { kind: 'not-found' };

/** Resuelve la ruta de la aplicación a partir de la URL actual. */
export function routeFromLocation(pathname: string, search: string): Route {
  const isSearchPage = pathname.replace(/\/+$/, '') === '/search';
  const hasArticleQuery = new URLSearchParams(search).has('articulo');

  if (!isSearchPage && !hasArticleQuery) return { kind: 'home' };
  return routeFromSearch(search);
}

/** Valida el parámetro `articulo` y devuelve la ruta de artículo o de no encontrado. */
export function routeFromSearch(search: string): Route {
  const value = new URLSearchParams(search).get('articulo');
  if (value === null) return { kind: 'not-found' };

  if (!/^\d+$/.test(value)) return { kind: 'not-found' };
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > ARTICLE_COUNT) {
    return { kind: 'not-found' };
  }

  return { kind: 'article', number };
}

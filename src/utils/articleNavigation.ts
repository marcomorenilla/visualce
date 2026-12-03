import type { MouseEvent } from 'react';
import { ARTICLE_COUNT } from '../data/articleConstants';

/** Calcula los números adyacentes; los límites se aplican al deshabilitar controles. */
export function getAdjacentArticleNumbers(articleNumber: number) {
  return {
    previous: articleNumber - 1,
    next: articleNumber + 1,
    last: ARTICLE_COUNT,
  };
}

/**
 * Intercepta solo clics principales sin modificadores para mantener la navegación
 * interna; los clics con modificadores conservan el comportamiento nativo del enlace.
 */
export function handleArticleLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  articleNumber: number,
  onSelectArticle: (number: number) => void,
) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  onSelectArticle(articleNumber);
}

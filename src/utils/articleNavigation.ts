import type { MouseEvent } from 'react';
import { ARTICLE_COUNT } from '../data/articleConstants';

export function getAdjacentArticleNumbers(articleNumber: number) {
  return {
    previous: articleNumber - 1,
    next: articleNumber + 1,
    last: ARTICLE_COUNT,
  };
}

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

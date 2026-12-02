import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import { loadArticles, type Article } from '../data/articles';
import { routeFromSearch, type Route } from '../utils/studyRoute';

export type LoadState =
  | { kind: 'loading' }
  | { kind: 'ready'; articles: Article[] }
  | { kind: 'error'; message: string };

export default function useStudyApp() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined'
      ? { kind: 'search' }
      : routeFromSearch(window.location.search),
  );
  const [loadState, setLoadState] = useState<LoadState>({ kind: 'loading' });
  const [retryCount, setRetryCount] = useState(0);
  const shouldFocusView = useRef(route.kind !== 'search');

  useEffect(() => {
    let active = true;
    setLoadState({ kind: 'loading' });

    void loadArticles()
      .then((articles) => {
        if (active) setLoadState({ kind: 'ready', articles });
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error
            ? error.message
            : 'No se pudieron cargar los artículos por un error inesperado.';
        setLoadState({ kind: 'error', message });
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  useEffect(() => {
    function handlePopState() {
      shouldFocusView.current = true;
      setRoute(routeFromSearch(window.location.search));
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (loadState.kind !== 'ready' || !shouldFocusView.current) return;

    const headingId =
      route.kind === 'article'
        ? 'article-heading'
        : route.kind === 'search'
          ? 'search-heading'
          : 'route-heading';
    document.getElementById(headingId)?.focus();
    shouldFocusView.current = false;
  }, [loadState.kind, route]);

  const articlesByNumber = useMemo(() => {
    if (loadState.kind !== 'ready') return new Map<number, Article>();
    return new Map(loadState.articles.map((article) => [article.number, article]));
  }, [loadState]);

  const navigateToSearch = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('articulo');
    window.history.pushState({}, '', url.toString());
    shouldFocusView.current = true;
    setRoute({ kind: 'search' });
  }, []);

  const navigateToArticle = useCallback((number: number) => {
    const url = new URL(window.location.href);
    url.searchParams.set('articulo', String(number));
    window.history.pushState({}, '', url.toString());
    shouldFocusView.current = true;
    setRoute({ kind: 'article', number });
  }, []);
  const handleBrandClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      navigateToSearch();
    },
    [navigateToSearch],
  );
  const retry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  return {
    route,
    loadState,
    articlesByNumber,
    navigateToSearch,
    navigateToArticle,
    handleBrandClick,
    retry,
  };
}

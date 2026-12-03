import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { loadArticles, type Article } from '../data/articles';
import { routeFromLocation, type Route } from '../utils/studyRoute';

export type LoadState =
  | { kind: 'loading' }
  | { kind: 'ready'; articles: Article[] }
  | { kind: 'error'; message: string };

/** Coordina la carga de artículos, la ruta actual y la navegación del lector. */
export default function useStudyApp() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined'
      ? { kind: 'home' }
      : routeFromLocation(window.location.pathname, window.location.search),
  );
  const [loadState, setLoadState] = useState<LoadState>({ kind: 'loading' });
  const [retryCount, setRetryCount] = useState(0);
  const shouldFocusView = useRef(route.kind !== 'home');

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
      // Evita actualizar estado si la petición termina después de desmontar el hook.
      active = false;
    };
  }, [retryCount]);

  useEffect(() => {
    function handlePopState() {
      shouldFocusView.current = true;
      setRoute(routeFromLocation(window.location.pathname, window.location.search));
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (loadState.kind !== 'ready' || !shouldFocusView.current) return;

    // Al cambiar de ruta, mueve el foco al título principal para orientar a usuarios de teclado.
    const headingId =
      route.kind === 'article'
        ? 'article-heading'
        : route.kind === 'home'
          ? 'search-heading'
          : 'route-heading';
    document.getElementById(headingId)?.focus();
    shouldFocusView.current = false;
  }, [loadState.kind, route]);

  const articlesByNumber = useMemo(() => {
    if (loadState.kind !== 'ready') return new Map<number, Article>();
    return new Map(loadState.articles.map((article) => [article.number, article]));
  }, [loadState]);

  const navigateToHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    shouldFocusView.current = true;
    setRoute({ kind: 'home' });
  }, []);

  const navigateToArticle = useCallback((number: number) => {
    window.history.pushState({}, '', `/search?articulo=${number}`);
    shouldFocusView.current = true;
    setRoute({ kind: 'article', number });
  }, []);
  const retry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  return {
    route,
    loadState,
    articlesByNumber,
    navigateToHome,
    navigateToArticle,
    retry,
  };
}

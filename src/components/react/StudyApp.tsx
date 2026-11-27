import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadArticles, type Article } from '../../data/articles';
import ConstitutionOutline from './ConstitutionOutline';
import ArticleDetail from './ArticleDetail';
import ArticleSearch from './ArticleSearch';

type Route =
  | { kind: 'search' }
  | { kind: 'article'; number: number }
  | { kind: 'not-found' };

type LoadState =
  | { kind: 'loading' }
  | { kind: 'ready'; articles: Article[] }
  | { kind: 'error'; message: string };

function routeFromLocation(): Route {
  if (typeof window === 'undefined') return { kind: 'search' };

  const value = new URLSearchParams(window.location.search).get('articulo');
  if (value === null) return { kind: 'search' };

  if (!/^\d+$/.test(value)) return { kind: 'not-found' };
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > 169) {
    return { kind: 'not-found' };
  }

  return { kind: 'article', number };
}

export default function StudyApp() {
  const [route, setRoute] = useState<Route>(routeFromLocation);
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
      setRoute(routeFromLocation());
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

  let pageContent;
  if (loadState.kind === 'loading') {
    pageContent = (
      <main className="page-main">
        <section className="status-page" role="status" aria-live="polite">
          <h1>Cargando los artículos</h1>
          <p>Conectando con la Constitución Española.</p>
        </section>
      </main>
    );
  } else if (loadState.kind === 'error') {
    pageContent = (
      <main className="page-main">
        <section className="status-page" aria-labelledby="load-error-heading">
          <h1 id="load-error-heading">No se pudo abrir la Constitución</h1>
          <p className="load-error" role="alert">
            {loadState.message}
          </p>
          <button
            className="primary-button"
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Reintentar
          </button>
        </section>
      </main>
    );
  } else if (route.kind === 'search') {
    pageContent = (
      <main className="page-main">
        <section className="search-page" aria-labelledby="search-heading">
          <div className="search-intro">
            <p className="eyebrow">Constitución Española de 1978</p>
            <h1 id="search-heading" tabIndex={-1}>
              Encuentra el artículo que quieres estudiar.
            </h1>
            <p className="intro-copy">
              Consulta el texto constitucional y avanza entre artículos a tu propio ritmo.
            </p>
            <p className="article-count">
              <span className="count-rule" aria-hidden="true" />
              <span>169 artículos disponibles</span>
            </p>
          </div>
          <ArticleSearch onSelectArticle={navigateToArticle} />
        </section>
        <ConstitutionOutline
          articles={loadState.articles}
          onSelectArticle={navigateToArticle}
        />
      </main>
    );
  } else if (route.kind === 'not-found') {
    pageContent = (
      <main className="page-main">
        <section className="status-page" aria-labelledby="route-heading">
          <h1 id="route-heading" tabIndex={-1}>
            No existe ese artículo
          </h1>
          <p>El número de artículo debe estar entre 1 y 169.</p>
          <button className="primary-button" type="button" onClick={navigateToSearch}>
            Volver al buscador
          </button>
        </section>
      </main>
    );
  } else {
    const article = articlesByNumber.get(route.number);
    pageContent = article ? (
      <ArticleDetail
        article={article}
        onGoBack={navigateToSearch}
        onSelectArticle={navigateToArticle}
      />
    ) : (
      <main className="page-main">
        <section className="status-page" aria-labelledby="route-heading">
          <h1 id="route-heading" tabIndex={-1}>
            No existe ese artículo
          </h1>
          <p>El artículo solicitado no está disponible en los datos cargados.</p>
          <button className="primary-button" type="button" onClick={navigateToSearch}>
            Volver al buscador
          </button>
        </section>
      </main>
    );
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a
          className="brand-link"
          href="/"
          onClick={(event) => {
            event.preventDefault();
            navigateToSearch();
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            CE
          </span>
          <span>
            <span className="brand-name">Constitución Española</span>
            <span className="brand-caption">Guía de estudio</span>
          </span>
        </a>
        {route.kind === 'article' && (
          <button className="header-action" type="button" onClick={navigateToSearch}>
            Buscar otro artículo
          </button>
        )}
      </header>
      {pageContent}
      <footer className="site-footer">
        Constitución Española de 1978 · Texto consolidado para estudio
      </footer>
    </div>
  );
}

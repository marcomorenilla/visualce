import { Fragment } from 'react';
import useStudyApp from '../../hooks/useStudyApp';
import ConstitutionOutline from './ConstitutionOutline';
import ArticleDetail from './ArticleDetail';
import ArticleSearch from './ArticleSearch';

/** Renderiza los estados de carga y las vistas que corresponden a la ruta activa. */
export default function StudyApp() {
  const {
    route,
    loadState,
    articlesByNumber,
    navigateToHome,
    navigateToArticle,
    retry,
  } = useStudyApp();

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
            onClick={retry}
          >
            Reintentar
          </button>
        </section>
      </main>
    );
  } else if (route.kind === 'home') {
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
          <p>Indica un artículo válido, del 1 al 169, para consultar sus resultados.</p>
          <button className="primary-button" type="button" onClick={navigateToHome}>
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
        onGoBack={navigateToHome}
        onSelectArticle={navigateToArticle}
      />
    ) : (
      <main className="page-main">
        <section className="status-page" aria-labelledby="route-heading">
          <h1 id="route-heading" tabIndex={-1}>
            No existe ese artículo
          </h1>
          <p>El artículo solicitado no está disponible en los datos cargados.</p>
          <button className="primary-button" type="button" onClick={navigateToHome}>
            Volver al buscador
          </button>
        </section>
      </main>
    );
  }

  let pageKey: string = loadState.kind;
  if (loadState.kind === 'ready') {
    pageKey = route.kind === 'article' ? `article-${route.number}` : route.kind;
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a
          className="brand-link"
          href="/"
        >
          <span className="brand-mark" aria-hidden="true">
            CE
          </span>
          <span>
            <span className="brand-name">Constitución Española</span>
            <span className="brand-caption">Guía de estudio</span>
          </span>
        </a>
      </header>
      <Fragment key={pageKey}>{pageContent}</Fragment>
      <footer className="site-footer">
        Constitución Española de 1978 · Texto consolidado para estudio
      </footer>
    </div>
  );
}

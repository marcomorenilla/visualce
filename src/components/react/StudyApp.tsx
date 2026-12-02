import useStudyApp from '../../hooks/useStudyApp';
import ConstitutionOutline from './ConstitutionOutline';
import ArticleDetail from './ArticleDetail';
import ArticleSearch from './ArticleSearch';

export default function StudyApp() {
  const {
    route,
    loadState,
    articlesByNumber,
    navigateToSearch,
    navigateToArticle,
    handleBrandClick,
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
          onClick={handleBrandClick}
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

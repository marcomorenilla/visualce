import type { Article } from '../../data/articles';
import { getAdjacentArticleNumbers } from '../../utils/articleNavigation';

interface ArticleDetailProps {
  article: Article;
  onGoBack: () => void;
  onSelectArticle: (number: number) => void;
}

/** Muestra el texto, contexto y navegación secuencial de un artículo. */
export default function ArticleDetail({
  article,
  onGoBack,
  onSelectArticle,
}: ArticleDetailProps) {
  const { previous: previousNumber, next: nextNumber, last } =
    getAdjacentArticleNumbers(article.number);
  const summary = article.summary?.trim();
  const metadata = [
    { label: 'Título', value: article.title },
    ...(article.chapter ? [{ label: 'Capítulo', value: article.chapter }] : []),
    ...(article.section ? [{ label: 'Sección', value: article.section }] : []),
    { label: 'Número', value: String(article.number) },
  ];

  return (
    <main className="page-main">
      <article className="detail-page">
        <button className="detail-back" type="button" onClick={onGoBack}>
          <span aria-hidden="true">←</span>
          Buscar otro artículo
        </button>

        <div className="article-sheet">
          <p className="article-number">Artículo {article.number}</p>
          <h1 id="article-heading" tabIndex={-1}>
            Artículo {article.number}
          </h1>
          <div className="article-context" aria-label="Ubicación en la Constitución">
            <span className="article-context-badge article-context-title">
              {article.title}
            </span>
            {article.chapter && (
              <span className="article-context-badge article-context-chapter">
                {article.chapter}
              </span>
            )}
            {article.section && (
              <span className="article-context-badge article-context-section">
                {article.section}
              </span>
            )}
          </div>
          <hr className="article-divider" />
          <section aria-labelledby="article-text-heading">
            <h2 id="article-text-heading" className="visually-hidden">
              Texto del artículo {article.number}
            </h2>
            <p className="article-text">{article.content}</p>
          </section>
        </div>

        <section
          className="article-information"
          aria-label="Resumen y ficha técnica"
        >
          {summary && (
            <aside className="article-summary" aria-labelledby="article-summary-heading">
              <div className="article-information-heading">
                <svg
                  className="article-summary-icon"
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18h6M10 22h4M8.2 14.5a7 7 0 1 1 7.6 0c-.9.6-1.3 1.4-1.3 2.5h-5c0-1.1-.4-1.9-1.3-2.5Z" />
                </svg>
                <h2 id="article-summary-heading">Resumen</h2>
              </div>
              <p>{summary}</p>
            </aside>
          )}

          <section className="article-technical-sheet" aria-labelledby="article-metadata-heading">
            <h2 id="article-metadata-heading">Ficha técnica</h2>
            <dl>
              {metadata.map(({ label, value }) => (
                <div className="article-metadata-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </section>

        <nav className="article-navigation" aria-label="Navegación entre artículos">
          <button
            className="secondary-button"
            type="button"
            aria-label={`Artículo anterior${previousNumber > 0 ? `, ${previousNumber}` : ''}`}
            disabled={previousNumber < 1}
            onClick={() => onSelectArticle(previousNumber)}
          >
            <span className="nav-caption">Anterior</span>
            <span>{previousNumber > 0 ? `Artículo ${previousNumber}` : 'Primer artículo'}</span>
          </button>
          <button
            className="secondary-button next-button"
            type="button"
            aria-label={`Artículo siguiente${nextNumber <= last ? `, ${nextNumber}` : ''}`}
            disabled={nextNumber > last}
            onClick={() => onSelectArticle(nextNumber)}
          >
            <span className="nav-caption">Siguiente</span>
            <span>{nextNumber <= last ? `Artículo ${nextNumber}` : 'Último artículo'}</span>
          </button>
        </nav>
      </article>
    </main>
  );
}

import type { Article } from '../../data/articles';
import { getAdjacentArticleNumbers } from '../../utils/articleNavigation';

interface ArticleDetailProps {
  article: Article;
  onGoBack: () => void;
  onSelectArticle: (number: number) => void;
}

export default function ArticleDetail({
  article,
  onGoBack,
  onSelectArticle,
}: ArticleDetailProps) {
  const { previous: previousNumber, next: nextNumber, last } =
    getAdjacentArticleNumbers(article.number);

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

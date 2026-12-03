import type { Article } from '../../../data/articles';
import { handleArticleLinkClick } from '../../../utils/articleNavigation';

interface ArticleLinksProps {
  articles: Article[];
  onSelectArticle: (number: number) => void;
}

export default function ArticleLinks({
  articles,
  onSelectArticle,
}: ArticleLinksProps) {
  if (articles.length === 0) return null;

  return (
    <ul className="outline-article-list">
      {articles.map((article) => (
        <li key={article.number}>
          <a
            className="outline-article-link"
            href={`/search?articulo=${article.number}`}
            aria-label={`Abrir artículo ${article.number}`}
            onClick={(event) =>
              handleArticleLinkClick(event, article.number, onSelectArticle)
            }
          >
            Artículo {article.number}
          </a>
        </li>
      ))}
    </ul>
  );
}

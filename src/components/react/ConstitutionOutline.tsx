import type { Article } from "../../data/articles";
import useConstitutionOutline from "../../hooks/useConstitutionOutline";
import TitleNode from "./outline/TitleNode";

interface ConstitutionOutlineProps {
  articles: Article[];
  onSelectArticle: (number: number) => void;
}

/** Presenta el índice jerárquico y los controles para expandir o contraer sus nodos. */
export default function ConstitutionOutline({
  articles,
  onSelectArticle,
}: ConstitutionOutlineProps) {
  const {
    structure,
    openIds,
    toggleDisclosure,
    expandAll,
    collapseAll,
  } = useConstitutionOutline(articles);

  return (
    <section className="outline-section" aria-labelledby="outline-heading">
      <div className="outline-header">
        <div>
          <h2 id="outline-heading">Estructura de la Constitución</h2>
          <p>
            Despliega los títulos, capítulos y secciones para abrir un artículo.
          </p>
        </div>
        <div className="outline-actions">
          <button
            className="secondary-button"
            type="button"
            aria-controls="constitution-outline"
            onClick={expandAll}
          >
            Expandir todo
          </button>
          <button
            className="secondary-button"
            type="button"
            aria-controls="constitution-outline"
            onClick={collapseAll}
          >
            Contraer todo
          </button>
        </div>
      </div>
      <div className="outline-list" id="constitution-outline">
        {structure.map((title) => (
          <TitleNode
            key={title.id}
            title={title}
            openIds={openIds}
            onToggle={toggleDisclosure}
            onSelectArticle={onSelectArticle}
          />
        ))}
      </div>
    </section>
  );
}

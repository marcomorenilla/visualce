import type { ReactNode } from 'react';
import {
  formatArticleRange,
  type ArticleRange,
} from '../../../data/constitutionStructure';

type HeadingLevel = 'h3' | 'h4' | 'h5';

interface DisclosureProps {
  id: string;
  label: string;
  range: ArticleRange;
  level: HeadingLevel;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}

/** Renderiza un nodo plegable con su estado y panel enlazados para accesibilidad. */
export default function Disclosure({
  id,
  label,
  range,
  level,
  open,
  onToggle,
  children,
}: DisclosureProps) {
  const Heading = level;
  const panelId = `${id}-panel`;

  return (
    <section className={`outline-group outline-group-${level}`}>
      <Heading className="outline-group-heading">
        <button
          className="outline-toggle"
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(id)}
        >
          <span className="outline-toggle-label">{label}</span>
          <span className="outline-range">{formatArticleRange(range)}</span>
          <span
            className={`outline-chevron${open ? ' is-open' : ''}`}
            aria-hidden="true"
          />
        </button>
      </Heading>
      <div className="outline-panel" id={panelId} hidden={!open}>
        {children}
      </div>
    </section>
  );
}

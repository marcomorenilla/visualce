import { useMemo, useState, type MouseEvent, type ReactNode } from 'react';
import {
  buildConstitutionStructure,
  formatArticleRange,
  formatStructureName,
  type ArticleRange,
  type StructureChapter,
  type StructureSection,
  type StructureTitle,
} from '../../data/constitutionStructure';
import type { Article } from '../../data/articles';

interface ConstitutionOutlineProps {
  articles: Article[];
  onSelectArticle: (number: number) => void;
}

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

function Disclosure({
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
          <span className={`outline-chevron${open ? ' is-open' : ''}`} aria-hidden="true" />
        </button>
      </Heading>
      <div className="outline-panel" id={panelId} hidden={!open}>
        {children}
      </div>
    </section>
  );
}

function collectDisclosureIds(titles: StructureTitle[]): string[] {
  return titles.flatMap((title) => [
    title.id,
    ...title.chapters.flatMap((chapter) => [
      chapter.id,
      ...chapter.sections.map((section) => section.id),
    ]),
  ]);
}

function getDefaultOpenIds(titles: StructureTitle[]): Set<string> {
  const initiallyOpen = new Set<string>();
  const preliminaryTitle = titles[0];
  const firstFullTitle = titles[1];

  if (preliminaryTitle) initiallyOpen.add(preliminaryTitle.id);
  if (firstFullTitle) {
    initiallyOpen.add(firstFullTitle.id);
    const rightsChapterIndex = firstFullTitle.chapters.findIndex((chapter) =>
      chapter.name.startsWith('CAPÍTULO SEGUNDO'),
    );
    const rightsChapter = firstFullTitle.chapters[rightsChapterIndex];
    if (rightsChapter) initiallyOpen.add(rightsChapter.id);
  }

  return initiallyOpen;
}

function handleArticleLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  articleNumber: number,
  onSelectArticle: (number: number) => void,
) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  onSelectArticle(articleNumber);
}

function ArticleLinks({
  articles,
  onSelectArticle,
}: {
  articles: Article[];
  onSelectArticle: (number: number) => void;
}) {
  if (articles.length === 0) return null;

  return (
    <ul className="outline-article-list">
      {articles.map((article) => (
        <li key={article.number}>
          <a
            className="outline-article-link"
            href={`?articulo=${article.number}`}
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

function SectionNode({
  section,
  openIds,
  onToggle,
  onSelectArticle,
}: {
  section: StructureSection;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectArticle: (number: number) => void;
}) {
  return (
    <Disclosure
      id={section.id}
      label={formatStructureName(section.name)}
      range={section.range}
      level="h5"
      open={openIds.has(section.id)}
      onToggle={onToggle}
    >
      <ArticleLinks articles={section.articles} onSelectArticle={onSelectArticle} />
    </Disclosure>
  );
}

function ChapterNode({
  chapter,
  openIds,
  onToggle,
  onSelectArticle,
}: {
  chapter: StructureChapter;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectArticle: (number: number) => void;
}) {
  return (
    <Disclosure
      id={chapter.id}
      label={formatStructureName(chapter.name)}
      range={chapter.range}
      level="h4"
      open={openIds.has(chapter.id)}
      onToggle={onToggle}
    >
      <ArticleLinks articles={chapter.articles} onSelectArticle={onSelectArticle} />
      {chapter.sections.length > 0 && (
        <div className="outline-section-list">
          {chapter.sections.map((section) => (
            <SectionNode
              key={section.id}
              section={section}
              openIds={openIds}
              onToggle={onToggle}
              onSelectArticle={onSelectArticle}
            />
          ))}
        </div>
      )}
    </Disclosure>
  );
}

function TitleNode({
  title,
  openIds,
  onToggle,
  onSelectArticle,
}: {
  title: StructureTitle;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectArticle: (number: number) => void;
}) {
  return (
    <Disclosure
      id={title.id}
      label={formatStructureName(title.name)}
      range={title.range}
      level="h3"
      open={openIds.has(title.id)}
      onToggle={onToggle}
    >
      <ArticleLinks articles={title.articles} onSelectArticle={onSelectArticle} />
      {title.chapters.length > 0 && (
        <div className="outline-chapter-list">
          {title.chapters.map((chapter) => (
            <ChapterNode
              key={chapter.id}
              chapter={chapter}
              openIds={openIds}
              onToggle={onToggle}
              onSelectArticle={onSelectArticle}
            />
          ))}
        </div>
      )}
    </Disclosure>
  );
}

export default function ConstitutionOutline({
  articles,
  onSelectArticle,
}: ConstitutionOutlineProps) {
  const structure = useMemo(() => buildConstitutionStructure(articles), [articles]);
  const disclosureIds = useMemo(() => collectDisclosureIds(structure), [structure]);
  const [openIds, setOpenIds] = useState<Set<string>>(() =>
    getDefaultOpenIds(structure),
  );

  function toggleDisclosure(id: string) {
    setOpenIds((currentIds) => {
      const nextIds = new Set(currentIds);
      if (nextIds.has(id)) nextIds.delete(id);
      else nextIds.add(id);
      return nextIds;
    });
  }

  return (
    <section className="outline-section" aria-labelledby="outline-heading">
      <div className="outline-header">
        <div>
          <h2 id="outline-heading">Estructura de la Constitución</h2>
          <p>Despliega los títulos, capítulos y secciones para abrir un artículo.</p>
        </div>
        <div className="outline-actions">
          <button
            className="secondary-button"
            type="button"
            aria-controls="constitution-outline"
            onClick={() => setOpenIds(new Set(disclosureIds))}
          >
            Expandir todo
          </button>
          <button
            className="secondary-button"
            type="button"
            aria-controls="constitution-outline"
            onClick={() => setOpenIds(new Set())}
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

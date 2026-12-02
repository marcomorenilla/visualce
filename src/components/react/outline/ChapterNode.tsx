import type { StructureChapter } from '../../../data/constitutionStructure';
import { formatStructureName } from '../../../data/constitutionStructure';
import ArticleLinks from './ArticleLinks';
import Disclosure from './Disclosure';
import SectionNode from './SectionNode';

interface ChapterNodeProps {
  chapter: StructureChapter;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectArticle: (number: number) => void;
}

export default function ChapterNode({
  chapter,
  openIds,
  onToggle,
  onSelectArticle,
}: ChapterNodeProps) {
  return (
    <Disclosure
      id={chapter.id}
      label={formatStructureName(chapter.name)}
      range={chapter.range}
      level="h4"
      open={openIds.has(chapter.id)}
      onToggle={onToggle}
    >
      <ArticleLinks
        articles={chapter.articles}
        onSelectArticle={onSelectArticle}
      />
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

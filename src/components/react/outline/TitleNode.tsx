import type { StructureTitle } from '../../../data/constitutionStructure';
import { formatStructureName } from '../../../data/constitutionStructure';
import ArticleLinks from './ArticleLinks';
import ChapterNode from './ChapterNode';
import Disclosure from './Disclosure';

interface TitleNodeProps {
  title: StructureTitle;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectArticle: (number: number) => void;
}

export default function TitleNode({
  title,
  openIds,
  onToggle,
  onSelectArticle,
}: TitleNodeProps) {
  return (
    <Disclosure
      id={title.id}
      label={formatStructureName(title.name)}
      range={title.range}
      level="h3"
      open={openIds.has(title.id)}
      onToggle={onToggle}
    >
      <ArticleLinks
        articles={title.articles}
        onSelectArticle={onSelectArticle}
      />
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

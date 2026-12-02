import type { StructureSection } from '../../../data/constitutionStructure';
import { formatStructureName } from '../../../data/constitutionStructure';
import ArticleLinks from './ArticleLinks';
import Disclosure from './Disclosure';

interface SectionNodeProps {
  section: StructureSection;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectArticle: (number: number) => void;
}

export default function SectionNode({
  section,
  openIds,
  onToggle,
  onSelectArticle,
}: SectionNodeProps) {
  return (
    <Disclosure
      id={section.id}
      label={formatStructureName(section.name)}
      range={section.range}
      level="h5"
      open={openIds.has(section.id)}
      onToggle={onToggle}
    >
      <ArticleLinks
        articles={section.articles}
        onSelectArticle={onSelectArticle}
      />
    </Disclosure>
  );
}

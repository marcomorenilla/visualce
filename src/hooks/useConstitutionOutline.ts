import { useCallback, useMemo, useState } from 'react';
import { buildConstitutionStructure } from '../data/constitutionStructure';
import type { Article } from '../data/articles';
import { collectDisclosureIds } from '../utils/constitutionOutline';

/** Mantiene el árbol de la Constitución y el estado de expansión de sus nodos. */
export default function useConstitutionOutline(articles: Article[]) {
  const structure = useMemo(
    () => buildConstitutionStructure(articles),
    [articles],
  );
  const disclosureIds = useMemo(
    () => collectDisclosureIds(structure),
    [structure],
  );
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  /** Actualiza el conjunto de nodos abiertos sin mutar el estado anterior. */
  const toggleDisclosure = useCallback((id: string) => {
    setOpenIds((currentIds) => {
      const nextIds = new Set(currentIds);
      if (nextIds.has(id)) nextIds.delete(id);
      else nextIds.add(id);
      return nextIds;
    });
  }, []);

  const expandAll = useCallback(() => {
    setOpenIds(new Set(disclosureIds));
  }, [disclosureIds]);

  const collapseAll = useCallback(() => {
    setOpenIds(new Set());
  }, []);

  return {
    structure,
    openIds,
    toggleDisclosure,
    expandAll,
    collapseAll,
  };
}

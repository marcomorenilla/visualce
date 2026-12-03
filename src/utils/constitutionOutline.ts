import type { StructureTitle } from '../data/constitutionStructure';

/** Devuelve los identificadores de títulos, capítulos y secciones expandibles. */
export function collectDisclosureIds(titles: StructureTitle[]): string[] {
  return titles.flatMap((title) => [
    title.id,
    ...title.chapters.flatMap((chapter) => [
      chapter.id,
      ...chapter.sections.map((section) => section.id),
    ]),
  ]);
}

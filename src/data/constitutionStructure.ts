import type { Article } from './articles';

/** Límites inclusivos y cantidad de artículos asociados a un nodo del índice. */
export interface ArticleRange {
  first: number;
  last: number;
  count: number;
}

/** Artículos asignados directamente a una sección, sin subdivisiones adicionales. */
export interface StructureSection {
  id: string;
  name: string;
  range: ArticleRange;
  articles: Article[];
}

/** Artículos del capítulo no asignados a una de sus secciones. */
export interface StructureChapter {
  id: string;
  name: string;
  range: ArticleRange;
  articles: Article[];
  sections: StructureSection[];
}

/** Artículos del título no asignados a uno de sus capítulos. */
export interface StructureTitle {
  id: string;
  name: string;
  range: ArticleRange;
  articles: Article[];
  chapters: StructureChapter[];
}

interface MutableSection {
  id: string;
  name: string;
  articles: Article[];
}

interface MutableChapter {
  id: string;
  name: string;
  articles: Article[];
  sections: Map<string, MutableSection>;
}

interface MutableTitle {
  id: string;
  name: string;
  articles: Article[];
  chapters: Map<string, MutableChapter>;
}

function getRange(articles: Article[]): ArticleRange {
  const sortedNumbers = articles.map(({ number }) => number).sort((a, b) => a - b);
  const first = sortedNumbers[0];
  const last = sortedNumbers[sortedNumbers.length - 1];

  if (first === undefined || last === undefined) {
    throw new Error('No se puede calcular el rango de una sección sin artículos.');
  }

  return { first, last, count: sortedNumbers.length };
}

function combineArticles(
  directArticles: Article[],
  nestedArticles: Article[][],
): Article[] {
  return [...directArticles, ...nestedArticles.flat()].sort(
    (left, right) => left.number - right.number,
  );
}

export function formatStructureName(name: string): string {
  if (name === 'TÍTULO PRELIMINAR') return 'Título Preliminar';

  return name
    .replace(/^TÍTULO\b/u, 'Título')
    .replace(/^CAPÍTULO\b/u, 'Capítulo')
    .replace(/^SECCIÓN\b/u, 'Sección');
}

/** Presenta un rango como artículo único o como intervalo inclusivo. */
export function formatArticleRange({ first, last }: ArticleRange): string {
  return first === last ? `Art. ${first}` : `Arts. ${first}–${last}`;
}

/**
 * Agrupa los artículos según sus metadatos de título, capítulo y sección.
 * Los artículos se conservan en el nivel donde están clasificados y cada rango
 * de un nodo incluye también los artículos de sus descendientes.
 */
export function buildConstitutionStructure(articles: Article[]): StructureTitle[] {
  const titles = new Map<string, MutableTitle>();

  for (const article of articles) {
    let title = titles.get(article.title);
    if (!title) {
      title = {
        id: `title-${titles.size}`,
        name: article.title,
        articles: [],
        chapters: new Map(),
      };
      titles.set(article.title, title);
    }

    if (!article.chapter) {
      title.articles.push(article);
      continue;
    }

    let chapter = title.chapters.get(article.chapter);
    if (!chapter) {
      chapter = {
        id: `${title.id}-chapter-${title.chapters.size}`,
        name: article.chapter,
        articles: [],
        sections: new Map(),
      };
      title.chapters.set(article.chapter, chapter);
    }

    if (!article.section) {
      chapter.articles.push(article);
      continue;
    }

    let section = chapter.sections.get(article.section);
    if (!section) {
      section = {
        id: `${chapter.id}-section-${chapter.sections.size}`,
        name: article.section,
        articles: [],
      };
      chapter.sections.set(article.section, section);
    }
    section.articles.push(article);
  }

  return [...titles.values()].map((title) => {
    const chapters: StructureChapter[] = [...title.chapters.values()].map((chapter) => {
      const sections: StructureSection[] = [...chapter.sections.values()].map((section) => ({
        ...section,
        range: getRange(section.articles),
      }));
      const chapterArticles = combineArticles(
        chapter.articles,
        sections.map(({ articles: sectionArticles }) => sectionArticles),
      );

      return {
        ...chapter,
        sections,
        range: getRange(chapterArticles),
      };
    });
    const titleArticles = combineArticles(
      title.articles,
      chapters.map(({ articles: chapterArticles, sections }) =>
        combineArticles(
          chapterArticles,
          sections.map(({ articles: sectionArticles }) => sectionArticles),
        ),
      ),
    );

    return {
      ...title,
      chapters,
      range: getRange(titleArticles),
    };
  });
}

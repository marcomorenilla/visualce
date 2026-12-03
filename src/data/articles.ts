import type { Database } from '../lib/database.types';
import { getSupabaseClient } from '../lib/supabase';
import { ARTICLE_COUNT } from './articleConstants';

/** Campos de artículo que la interfaz necesita leer desde Supabase. */
export type Article = Pick<
  Database['public']['Tables']['articles']['Row'],
  'number' | 'title' | 'chapter' | 'section' | 'content' | 'summary'
>;

let articlesRequest: Promise<Article[]> | undefined;

/** Lee los artículos ordenados y comprueba que la colección esté completa y consecutiva. */
async function fetchArticles(): Promise<Article[]> {
  const { data, error } = await getSupabaseClient()
    .from('articles')
    .select('number, title, chapter, section, content, summary')
    .order('number', { ascending: true });

  if (error) {
    console.error('No se pudieron leer los artículos de Supabase.', error);
    if (error.code === '42501') {
      throw new Error(
        'Supabase denegó la lectura de public.articles. Revisa el permiso SELECT del rol anon y que la tabla esté expuesta en Data API; conserva RLS activa.',
      );
    }
    throw new Error('No se pudieron cargar los artículos. Comprueba la conexión e inténtalo de nuevo.');
  }

  if (!data) {
    throw new Error('Supabase no devolvió los artículos. Inténtalo de nuevo.');
  }

  if (data.length !== ARTICLE_COUNT) {
    throw new Error(
      `Se esperaban ${ARTICLE_COUNT} artículos y Supabase devolvió ${data.length}.`,
    );
  }

  for (const [index, article] of data.entries()) {
    const expectedNumber = index + 1;
    if (article.number !== expectedNumber) {
      throw new Error(
        `La colección de artículos no está completa: falta el artículo ${expectedNumber}.`,
      );
    }
  }

  return data;
}

/**
 * Carga los artículos compartiendo una petición en curso entre consumidores.
 * Si falla, descarta la promesa almacenada para permitir un reintento posterior.
 */
export function loadArticles(): Promise<Article[]> {
  if (!articlesRequest) {
    articlesRequest = fetchArticles().catch((error: unknown) => {
      articlesRequest = undefined;
      throw error;
    });
  }

  return articlesRequest;
}

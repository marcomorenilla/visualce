import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

let supabaseClient: SupabaseClient<Database> | undefined;

/**
 * Devuelve el cliente tipado de Supabase y lo crea solo la primera vez que se solicita.
 * Lanza un error explícito si faltan las variables públicas de configuración.
 */
export function getSupabaseClient(): SupabaseClient<Database> {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Falta configurar PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_ANON_KEY para cargar los artículos.',
    );
  }

  if (!supabaseClient) {
    supabaseClient = createClient<Database>(url, anonKey);
  }

  return supabaseClient;
}

/** Tipos de las tablas expuestas por la Data API de Supabase que consume la aplicación. */
export interface Database {
  public: {
    Tables: {
      articles: {
        Row: {
          id: number;
          number: number;
          title: string;
          chapter: string | null;
          section: string | null;
          content: string;
          summary: string | null;
          /** Columna generada para búsqueda de texto; no se escribe desde el cliente. */
          fts: string;
        };
        Insert: {
          id?: number;
          number: number;
          title: string;
          chapter?: string | null;
          section?: string | null;
          content: string;
          summary?: string | null;
          /** Columna generada por la base de datos. */
          fts?: never;
        };
        Update: {
          id?: number;
          number?: number;
          title?: string;
          chapter?: string | null;
          section?: string | null;
          content?: string;
          summary?: string | null;
          /** Columna generada por la base de datos. */
          fts?: never;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}

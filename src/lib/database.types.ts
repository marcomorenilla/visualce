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
          fts: string;
        };
        Insert: {
          id?: number;
          number: number;
          title: string;
          chapter?: string | null;
          section?: string | null;
          content: string;
          fts?: never;
        };
        Update: {
          id?: number;
          number?: number;
          title?: string;
          chapter?: string | null;
          section?: string | null;
          content?: string;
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

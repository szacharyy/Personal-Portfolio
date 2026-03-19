export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          title: string
          description: string
          tech_stack: string[] | null
          image_url: string | null
          github_url: string | null
          live_url: string | null
          featured: boolean | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          tech_stack?: string[] | null
          image_url?: string | null
          github_url?: string | null
          live_url?: string | null
          featured?: boolean | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          tech_stack?: string[] | null
          image_url?: string | null
          github_url?: string | null
          live_url?: string | null
          featured?: boolean | null
          created_at?: string
        }
      }
      certificates: {
        Row: {
          id: string
          title: string
          issuer: string
          image_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          issuer: string
          image_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          issuer?: string
          image_url?: string | null
          created_at?: string
        }
      }
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          message: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          message: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          message?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

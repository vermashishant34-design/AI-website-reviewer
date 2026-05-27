export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          username: string | null;
          avatar_url: string | null;
          email: string;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          full_name?: string | null;
          username?: string | null;
          avatar_url?: string | null;
          email: string;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          full_name?: string | null;
          username?: string | null;
          avatar_url?: string | null;
          email?: string;
          updated_at?: string | null;
        };
      };
      reports: {
        Row: {
          id: string;
          user_id: string;
          website_url: string;
          status: "pending" | "processing" | "completed" | "failed";
          overall_score: number | null;
          title: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          website_url: string;
          status?: "pending" | "processing" | "completed" | "failed";
          overall_score?: number | null;
          title?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          website_url?: string;
          status?: "pending" | "processing" | "completed" | "failed";
          overall_score?: number | null;
          title?: string | null;
          updated_at?: string | null;
        };
      };
      analysis_results: {
        Row: {
          id: string;
          report_id: string;
          ux_score: number;
          seo_score: number;
          accessibility_score: number;
          performance_score: number;
          insights: string;
          recommendations: string;
          created_at: string;
          details: Json | null;
        };
        Insert: {
          id?: string;
          report_id: string;
          ux_score: number;
          seo_score: number;
          accessibility_score: number;
          performance_score: number;
          insights: string;
          recommendations: string;
          created_at?: string;
          details?: Json | null;
        };
        Update: {
          ux_score?: number;
          seo_score?: number;
          accessibility_score?: number;
          performance_score?: number;
          insights?: string;
          recommendations?: string;
          details?: Json | null;
        };
      };
      screenshots: {
        Row: {
          id: string;
          report_id: string;
          image_url: string;
          device_type: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          image_url: string;
          device_type: string;
          created_at?: string;
        };
        Update: {
          image_url?: string;
          device_type?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          plan: string;
          usage_count: number;
          renewal_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          plan: string;
          usage_count?: number;
          renewal_date: string;
          created_at?: string;
        };
        Update: {
          plan?: string;
          usage_count?: number;
          renewal_date?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}

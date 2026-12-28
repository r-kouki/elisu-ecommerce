export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          email: string | null;
          phone: string | null;
          source: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email?: string | null;
          phone?: string | null;
          source?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          phone?: string | null;
          source?: string;
          created_at?: string;
        };
      };
      drops: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          drop_date: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          drop_date: string;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          drop_date?: string;
          is_active?: boolean;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          drop_id: string;
          name: string;
          description: string | null;
          price: number;
          sizes: string[];
          image_url: string | null;
          is_sold_out: boolean;
          badges: string[] | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          drop_id: string;
          name: string;
          description?: string | null;
          price: number;
          sizes: string[];
          image_url?: string | null;
          is_sold_out?: boolean;
          badges?: string[] | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          drop_id?: string;
          name?: string;
          description?: string | null;
          price?: number;
          sizes?: string[];
          image_url?: string | null;
          is_sold_out?: boolean;
          badges?: string[] | null;
          created_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          product_id: string;
          full_name: string;
          phone: string;
          email: string;
          address: string;
          governorate: string;
          size: string;
          quantity: number;
          notes: string | null;
          status: string;
          user_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          full_name: string;
          phone: string;
          email: string;
          address: string;
          governorate: string;
          size: string;
          quantity?: number;
          notes?: string | null;
          status?: string;
          user_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          full_name?: string;
          phone?: string;
          email?: string;
          address?: string;
          governorate?: string;
          size?: string;
          quantity?: number;
          notes?: string | null;
          status?: string;
          user_id?: string | null;
          created_at?: string;
        };
      };
      contacts: {
        Row: {
          id: string;
          name: string;
          email: string | null;
          phone: string | null;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          message: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string | null;
          phone?: string | null;
          message?: string;
          created_at?: string;
        };
      };
      workshops: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          date: string;
          location: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          date: string;
          location: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          date?: string;
          location?: string;
          status?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Lead = Database['public']['Tables']['leads']['Row'];
export type Drop = Database['public']['Tables']['drops']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type Contact = Database['public']['Tables']['contacts']['Row'];
export type Workshop = Database['public']['Tables']['workshops']['Row'];

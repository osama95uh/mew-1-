export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'admin' | 'moderator';

export interface Database {
  public: {
    Tables: {
      app_profiles: {
        Row: {
          id: string;
          username: string;
          display_name: string;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          display_name: string;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          display_name?: string;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          image_url: string;
          description: string;
          active: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          image_url?: string;
          description?: string;
          active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          image_url?: string;
          description?: string;
          active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          product_code: string;
          name: string;
          category_id: string | null;
          description: string;
          sizes: string[];
          size_type: string | null;
          stock_type: string | null;
          colors: string[];
          fabric_types: string[];
          sleeve_type: string | null;
          is_noor_original: boolean;
          featured: boolean;
          new_collection: boolean;
          published: boolean;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_code: string;
          name: string;
          category_id?: string | null;
          description?: string;
          sizes?: string[];
          size_type?: string | null;
          stock_type?: string | null;
          colors?: string[];
          fabric_types?: string[];
          sleeve_type?: string | null;
          is_noor_original?: boolean;
          featured?: boolean;
          new_collection?: boolean;
          published?: boolean;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          product_code?: string;
          name?: string;
          category_id?: string | null;
          description?: string;
          sizes?: string[];
          size_type?: string | null;
          stock_type?: string | null;
          colors?: string[];
          fabric_types?: string[];
          sleeve_type?: string | null;
          is_noor_original?: boolean;
          featured?: boolean;
          new_collection?: boolean;
          published?: boolean;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          }
        ];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          storage_path: string;
          public_url: string;
          is_primary: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          storage_path: string;
          public_url: string;
          is_primary?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          storage_path?: string;
          public_url?: string;
          is_primary?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      business_settings: {
        Row: {
          id: number;
          business_name: string | null;
          tagline: string | null;
          phone: string | null;
          phone_raw: string | null;
          whatsapp: string | null;
          whatsapp_raw: string | null;
          email: string | null;
          address: string | null;
          market_location: string | null;
          opening_hours: string | null;
          announcement: string | null;
          footer_text: string | null;
          logo_url: string | null;
          favicon_url: string | null;
          primary_color: string | null;
          secondary_color: string | null;
          updated_at: string;
        };
        Insert: {
          id?: number;
          business_name?: string | null;
          tagline?: string | null;
          phone?: string | null;
          phone_raw?: string | null;
          whatsapp?: string | null;
          whatsapp_raw?: string | null;
          email?: string | null;
          address?: string | null;
          market_location?: string | null;
          opening_hours?: string | null;
          announcement?: string | null;
          footer_text?: string | null;
          logo_url?: string | null;
          favicon_url?: string | null;
          primary_color?: string | null;
          secondary_color?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: number;
          business_name?: string | null;
          tagline?: string | null;
          phone?: string | null;
          phone_raw?: string | null;
          whatsapp?: string | null;
          whatsapp_raw?: string | null;
          email?: string | null;
          address?: string | null;
          market_location?: string | null;
          opening_hours?: string | null;
          announcement?: string | null;
          footer_text?: string | null;
          logo_url?: string | null;
          favicon_url?: string | null;
          primary_color?: string | null;
          secondary_color?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      banners: {
        Row: {
          id: string;
          title: string;
          subtitle: string;
          image_url: string;
          button_text: string;
          button_link: string;
          active: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title?: string;
          subtitle?: string;
          image_url?: string;
          button_text?: string;
          button_link?: string;
          active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          subtitle?: string;
          image_url?: string;
          button_text?: string;
          button_link?: string;
          active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      homepage_sections: {
        Row: {
          id: string;
          title: string;
          subtitle: string;
          section_type: string;
          category_id: string | null;
          product_limit: number;
          active: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          subtitle?: string;
          section_type: string;
          category_id?: string | null;
          product_limit?: number;
          active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          subtitle?: string;
          section_type?: string;
          category_id?: string | null;
          product_limit?: number;
          active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "homepage_sections_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          }
        ];
      };
      homepage_section_items: {
        Row: {
          id: string;
          section_id: string;
          product_id: string;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          section_id: string;
          product_id: string;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          section_id?: string;
          product_id?: string;
          display_order?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "homepage_section_items_section_id_fkey";
            columns: ["section_id"];
            isOneToOne: false;
            referencedRelation: "homepage_sections";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "homepage_section_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      activity_logs: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          entity_type: string | null;
          entity_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          action: string;
          entity_type?: string | null;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          action?: string;
          entity_type?: string | null;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_moderator_or_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      get_user_role: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
    };
    Enums: {
      user_role: UserRole;
    };
  };
}

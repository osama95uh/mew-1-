import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Database } from '../types/database';
import { activityLogService } from './activityLogService';
import { authService } from './authService';

export type DbHomepageSection = Database['public']['Tables']['homepage_sections']['Row'];
export type DbHomepageSectionInsert = Database['public']['Tables']['homepage_sections']['Insert'];
export type DbHomepageSectionUpdate = Database['public']['Tables']['homepage_sections']['Update'];

export type HomepageSectionType =
  | 'featured_products'
  | 'new_collection'
  | 'noor_originals'
  | 'category_products'
  | 'manual_products';

export interface HomepageSection {
  id: string;
  title: string;
  subtitle: string;
  sectionType: HomepageSectionType;
  categoryId?: string | null;
  categoryName?: string;
  categorySlug?: string;
  productLimit: number;
  active: boolean;
  displayOrder: number;
  manualProductIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export function mapDbSectionToSection(
  item: DbHomepageSection & {
    category?: { id: string; name: string; slug: string } | null;
    items?: Array<{ product_id: string; display_order: number }> | null;
  }
): HomepageSection {
  const manualProductIds = (item.items || [])
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
    .map(i => i.product_id);

  return {
    id: item.id,
    title: item.title,
    subtitle: item.subtitle || '',
    sectionType: item.section_type as HomepageSectionType,
    categoryId: item.category_id || null,
    categoryName: item.category?.name,
    categorySlug: item.category?.slug,
    productLimit: item.product_limit ?? 8,
    active: item.active !== false,
    displayOrder: item.display_order ?? 0,
    manualProductIds,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
  };
}

export const homepageSectionService = {
  /**
   * Fetch all homepage sections
   */
  async getSections(includeInactive = false): Promise<{ data: HomepageSection[] | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      let query = supabase
        .from('homepage_sections')
        .select(`
          *,
          category:categories(id, name, slug),
          items:homepage_section_items(product_id, display_order)
        `)
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (!includeInactive) {
        query = query.eq('active', true);
      }

      const { data, error } = await query;

      if (error) {
        if (error.code === 'PGRST205' || error.message?.includes('schema cache')) {
          return { data: [], error: null };
        }
        return { data: null, error: new Error(error.message) };
      }

      const sections = (data || []).map((row: any) => mapDbSectionToSection(row));
      return { data: sections, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Create a new homepage section
   */
  async createSection(sectionData: {
    title: string;
    subtitle?: string;
    sectionType: HomepageSectionType;
    categoryId?: string | null;
    productLimit?: number;
    active?: boolean;
    displayOrder?: number;
    manualProductIds?: string[];
  }): Promise<{ data: HomepageSection | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      const insertData: DbHomepageSectionInsert = {
        title: sectionData.title.trim(),
        subtitle: sectionData.subtitle?.trim() || '',
        section_type: sectionData.sectionType,
        category_id: sectionData.categoryId || null,
        product_limit: sectionData.productLimit || 8,
        active: sectionData.active !== false,
        display_order: sectionData.displayOrder ?? 0,
      };

      const { data, error } = await supabase
        .from('homepage_sections')
        .insert(insertData)
        .select(`
          *,
          category:categories(id, name, slug)
        `)
        .single();

      if (error) throw new Error(error.message);

      // If manual products provided
      if (sectionData.sectionType === 'manual_products' && sectionData.manualProductIds && sectionData.manualProductIds.length > 0) {
        const itemInserts = sectionData.manualProductIds.map((pId, idx) => ({
          section_id: data.id,
          product_id: pId,
          display_order: idx,
        }));
        await supabase.from('homepage_section_items').insert(itemInserts);
      }

      const created = mapDbSectionToSection({ ...data, items: [] });
      await activityLogService.logAction('homepage_section_created', 'homepage_section', created.id, { title: created.title });

      return { data: created, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Update an existing homepage section
   */
  async updateSection(
    id: string,
    updates: Partial<HomepageSection>
  ): Promise<{ data: HomepageSection | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      const dbUpdate: DbHomepageSectionUpdate = {
        updated_at: new Date().toISOString(),
      };

      if (updates.title !== undefined) dbUpdate.title = updates.title.trim();
      if (updates.subtitle !== undefined) dbUpdate.subtitle = updates.subtitle.trim();
      if (updates.sectionType !== undefined) dbUpdate.section_type = updates.sectionType;
      if (updates.categoryId !== undefined) dbUpdate.category_id = updates.categoryId;
      if (updates.productLimit !== undefined) dbUpdate.product_limit = updates.productLimit;
      if (updates.active !== undefined) dbUpdate.active = updates.active;
      if (updates.displayOrder !== undefined) dbUpdate.display_order = updates.displayOrder;

      const { data, error } = await supabase
        .from('homepage_sections')
        .update(dbUpdate)
        .eq('id', id)
        .select(`
          *,
          category:categories(id, name, slug),
          items:homepage_section_items(product_id, display_order)
        `)
        .single();

      if (error) throw new Error(error.message);

      // If manualProductIds updated
      if (updates.manualProductIds !== undefined) {
        await supabase.from('homepage_section_items').delete().eq('section_id', id);
        if (updates.manualProductIds.length > 0) {
          const itemInserts = updates.manualProductIds.map((pId, idx) => ({
            section_id: id,
            product_id: pId,
            display_order: idx,
          }));
          await supabase.from('homepage_section_items').insert(itemInserts);
        }
      }

      const updated = mapDbSectionToSection(data as any);
      await activityLogService.logAction('homepage_section_updated', 'homepage_section', id, { title: updated.title });

      return { data: updated, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Delete a homepage section
   */
  async deleteSection(id: string): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) return { success: true, error: null };

      await authService.ensureStaffSession('admin');

      // Section items will cascade delete if configured, but delete explicitly for safety
      await supabase.from('homepage_section_items').delete().eq('section_id', id);

      const { error } = await supabase
        .from('homepage_sections')
        .delete()
        .eq('id', id);

      if (error) throw new Error(error.message);

      await activityLogService.logAction('homepage_section_deleted', 'homepage_section', id);
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },

  /**
   * Reorder homepage sections (save display_order to database)
   */
  async reorderSections(orderedIds: string[]): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) return { success: true, error: null };

      await authService.ensureStaffSession('admin');

      for (let i = 0; i < orderedIds.length; i++) {
        await supabase
          .from('homepage_sections')
          .update({ display_order: i, updated_at: new Date().toISOString() })
          .eq('id', orderedIds[i]);
      }

      await activityLogService.logAction('homepage_sections_reordered', 'homepage_section', undefined, { count: orderedIds.length });
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },
};

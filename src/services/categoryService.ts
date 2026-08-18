import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Database } from '../types/database';
import { Category } from '../types';
import { storageService } from './storageService';
import { isDataUrl, dataUrlToBlob } from '../utils/imageUpload';
import { activityLogService } from './activityLogService';
import { authService } from './authService';

export type DbCategory = Database['public']['Tables']['categories']['Row'];
export type DbCategoryInsert = Database['public']['Tables']['categories']['Insert'];
export type DbCategoryUpdate = Database['public']['Tables']['categories']['Update'];

export function mapDbCategoryToCategory(db: DbCategory): Category {
  return {
    id: db.id,
    name: db.name,
    slug: db.slug,
    image: db.image_url || 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80',
    description: db.description || '',
    active: db.active !== false,
    displayOrder: db.display_order ?? 0,
  };
}

export const categoryService = {
  /**
   * Fetch all categories (active or all)
   */
  async getCategories(onlyActive = false): Promise<{ data: Category[] | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      let query = supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true })
        .order('name', { ascending: true });

      if (onlyActive) {
        query = query.eq('active', true);
      }

      const { data, error } = await query;

      if (error) {
        if (error.code === 'PGRST205' || error.message?.includes('schema cache')) {
          return { data: [], error: null };
        }
        return { data: null, error: new Error(error.message) };
      }

      return { data: (data || []).map(mapDbCategoryToCategory), error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Create a new category (Admin only)
   */
  async createCategory(categoryData: Omit<Category, 'id'>): Promise<{ data: Category | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      const slug = categoryData.slug || categoryData.name.toLowerCase().replace(/[^a-z0-9\u0980-\u09FF]+/g, '-').replace(/(^-|-$)/g, '');
      let finalImageUrl = categoryData.image;

      if (categoryData.image && isDataUrl(categoryData.image)) {
        const blob = dataUrlToBlob(categoryData.image);
        const uploadRes = await storageService.uploadCategoryImage(blob, slug);
        if (uploadRes.data) {
          finalImageUrl = uploadRes.data.publicUrl;
        }
      }

      const dbInsert: DbCategoryInsert = {
        name: categoryData.name.trim(),
        slug,
        image_url: finalImageUrl,
        description: categoryData.description || '',
        active: categoryData.active !== false,
        display_order: categoryData.displayOrder ?? 0,
      };

      const { data, error } = await supabase
        .from('categories')
        .insert(dbInsert)
        .select()
        .single();

      if (error) throw new Error(error.message);

      const created = mapDbCategoryToCategory(data);
      await activityLogService.logAction('category_created', 'category', created.id, { name: created.name });

      return { data: created, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Update category (Admin only)
   */
  async updateCategory(id: string, updates: Partial<Category>): Promise<{ data: Category | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      let finalImageUrl = updates.image;
      if (updates.image && isDataUrl(updates.image)) {
        const slug = updates.slug || id;
        const blob = dataUrlToBlob(updates.image);
        const uploadRes = await storageService.uploadCategoryImage(blob, slug);
        if (uploadRes.data) {
          finalImageUrl = uploadRes.data.publicUrl;
        }
      }

      const dbUpdate: DbCategoryUpdate = {
        updated_at: new Date().toISOString(),
      };

      if (updates.name !== undefined) dbUpdate.name = updates.name.trim();
      if (updates.slug !== undefined) dbUpdate.slug = updates.slug;
      if (finalImageUrl !== undefined) dbUpdate.image_url = finalImageUrl;
      if (updates.description !== undefined) dbUpdate.description = updates.description;
      if (updates.active !== undefined) dbUpdate.active = updates.active;
      if (updates.displayOrder !== undefined) dbUpdate.display_order = updates.displayOrder;

      const { data, error } = await supabase
        .from('categories')
        .update(dbUpdate)
        .eq('id', id)
        .select()
        .single();

      if (error) throw new Error(error.message);

      const updated = mapDbCategoryToCategory(data);
      await activityLogService.logAction('category_updated', 'category', id, { name: updated.name });

      return { data: updated, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Delete category (Admin only)
   */
  async deleteCategory(id: string): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);

      if (error) throw new Error(error.message);

      await activityLogService.logAction('category_deleted', 'category', id);
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },

  /**
   * Reorder categories
   */
  async reorderCategories(orderedIds: string[]): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) return { success: true, error: null };

      await authService.ensureStaffSession('admin');

      for (let i = 0; i < orderedIds.length; i++) {
        await supabase
          .from('categories')
          .update({ display_order: i, updated_at: new Date().toISOString() })
          .eq('id', orderedIds[i]);
      }

      await activityLogService.logAction('categories_reordered', 'category', undefined, { count: orderedIds.length });
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },
};

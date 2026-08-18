import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Database } from '../types/database';
import { storageService } from './storageService';
import { isDataUrl, dataUrlToBlob } from '../utils/imageUpload';
import { activityLogService } from './activityLogService';
import { authService } from './authService';

export type DbBanner = Database['public']['Tables']['banners']['Row'];
export type DbBannerInsert = Database['public']['Tables']['banners']['Insert'];
export type DbBannerUpdate = Database['public']['Tables']['banners']['Update'];

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
  active: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export function mapDbBannerToBanner(item: DbBanner): BannerItem {
  return {
    id: item.id,
    title: item.title,
    subtitle: item.subtitle || '',
    imageUrl: item.image_url,
    buttonText: item.button_text || 'কালেকশন দেখুন',
    buttonLink: item.button_link || '#products',
    active: item.active !== false,
    displayOrder: item.display_order ?? 0,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
  };
}

export const bannerService = {
  /**
   * Fetch all banners (public or admin)
   */
  async getBanners(includeInactive = false): Promise<{ data: BannerItem[] | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      let query = supabase
        .from('banners')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false });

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

      return {
        data: (data || []).map(mapDbBannerToBanner),
        error: null,
      };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Create a new banner
   */
  async createBanner(bannerData: {
    title: string;
    subtitle?: string;
    imageUrl: string;
    buttonText?: string;
    buttonLink?: string;
    active?: boolean;
    displayOrder?: number;
  }): Promise<{ data: BannerItem | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      let finalImageUrl = bannerData.imageUrl;

      // If imageUrl is dataUrl, upload to storage
      if (isDataUrl(bannerData.imageUrl)) {
        const blob = dataUrlToBlob(bannerData.imageUrl);
        const uploadRes = await storageService.uploadBannerImage(blob, bannerData.title.slice(0, 20));
        if (uploadRes.error || !uploadRes.data) {
          throw new Error(`ব্যানার ছবি আপলোড করতে সমস্যা হয়েছে: ${uploadRes.error?.message || 'Storage error'}`);
        }
        finalImageUrl = uploadRes.data.publicUrl;
      }

      const insertData: DbBannerInsert = {
        title: bannerData.title.trim(),
        subtitle: bannerData.subtitle?.trim() || '',
        image_url: finalImageUrl,
        button_text: bannerData.buttonText?.trim() || 'কালেকশন দেখুন',
        button_link: bannerData.buttonLink?.trim() || '#products',
        active: bannerData.active !== false,
        display_order: bannerData.displayOrder ?? 0,
      };

      const { data, error } = await supabase
        .from('banners')
        .insert(insertData)
        .select()
        .single();

      if (error) throw new Error(error.message);

      const created = mapDbBannerToBanner(data);
      await activityLogService.logAction('banner_created', 'banner', created.id, { title: created.title });

      return { data: created, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Update an existing banner
   */
  async updateBanner(
    id: string,
    updates: Partial<BannerItem>
  ): Promise<{ data: BannerItem | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      let finalImageUrl = updates.imageUrl;
      if (updates.imageUrl && isDataUrl(updates.imageUrl)) {
        const blob = dataUrlToBlob(updates.imageUrl);
        const uploadRes = await storageService.uploadBannerImage(blob, updates.title?.slice(0, 20) || id);
        if (uploadRes.data) {
          finalImageUrl = uploadRes.data.publicUrl;
        }
      }

      const dbUpdate: DbBannerUpdate = {
        updated_at: new Date().toISOString(),
      };

      if (updates.title !== undefined) dbUpdate.title = updates.title.trim();
      if (updates.subtitle !== undefined) dbUpdate.subtitle = updates.subtitle.trim();
      if (finalImageUrl !== undefined) dbUpdate.image_url = finalImageUrl;
      if (updates.buttonText !== undefined) dbUpdate.button_text = updates.buttonText.trim();
      if (updates.buttonLink !== undefined) dbUpdate.button_link = updates.buttonLink.trim();
      if (updates.active !== undefined) dbUpdate.active = updates.active;
      if (updates.displayOrder !== undefined) dbUpdate.display_order = updates.displayOrder;

      const { data, error } = await supabase
        .from('banners')
        .update(dbUpdate)
        .eq('id', id)
        .select()
        .single();

      if (error) throw new Error(error.message);

      const updated = mapDbBannerToBanner(data);
      await activityLogService.logAction('banner_updated', 'banner', id, { title: updated.title });

      return { data: updated, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Delete a banner
   */
  async deleteBanner(id: string): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { success: true, error: null };
      }

      await authService.ensureStaffSession('admin');

      const { error } = await supabase
        .from('banners')
        .delete()
        .eq('id', id);

      if (error) throw new Error(error.message);

      await activityLogService.logAction('banner_deleted', 'banner', id);
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },

  /**
   * Reorder banners
   */
  async reorderBanners(orderedIds: string[]): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) return { success: true, error: null };

      await authService.ensureStaffSession('admin');

      for (let i = 0; i < orderedIds.length; i++) {
        await supabase
          .from('banners')
          .update({ display_order: i, updated_at: new Date().toISOString() })
          .eq('id', orderedIds[i]);
      }

      await activityLogService.logAction('banners_reordered', 'banner', undefined, { count: orderedIds.length });
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },
};

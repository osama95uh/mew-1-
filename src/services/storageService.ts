import { supabase } from '../lib/supabase';

const BUCKET_NAME = 'product-images';

export interface StorageUploadResult {
  storagePath: string;
  publicUrl: string;
}

export const storageService = {
  /**
   * Upload a compressed image blob/file to Supabase Storage
   */
  async uploadProductImage(
    file: Blob | File,
    productCode: string,
    customFilename?: string
  ): Promise<{ data: StorageUploadResult | null; error: Error | null }> {
    try {
      // Clean and sanitize the product code for the folder name
      const safeCode = productCode.trim().replace(/[^a-zA-Z0-9_-]/g, '_').toUpperCase();
      const timestamp = Date.now();
      const randomSuffix = Math.random().toString(36).substring(2, 8);
      const filename = customFilename || `${timestamp}_${randomSuffix}.webp`;
      const storagePath = `products/${safeCode}/${filename}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(storagePath, file, {
          contentType: file.type || 'image/webp',
          cacheControl: '31536000', // 1 year cache
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(storagePath);

      return {
        data: {
          storagePath,
          publicUrl: urlData.publicUrl,
        },
        error: null,
      };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Upload a site branding asset (e.g. logo, favicon) to Supabase Storage
   */
  async uploadSiteAsset(
    file: Blob | File,
    assetName: 'logo' | 'favicon' | string
  ): Promise<{ data: StorageUploadResult | null; error: Error | null }> {
    try {
      const timestamp = Date.now();
      const safeName = assetName.replace(/[^a-zA-Z0-9_-]/g, '_');
      const storagePath = `site/${safeName}_${timestamp}.webp`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(storagePath, file, {
          contentType: file.type || 'image/webp',
          cacheControl: '31536000',
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(storagePath);

      return {
        data: {
          storagePath,
          publicUrl: urlData.publicUrl,
        },
        error: null,
      };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Upload a banner image to Supabase Storage
   */
  async uploadBannerImage(
    file: Blob | File,
    bannerSlug = 'hero'
  ): Promise<{ data: StorageUploadResult | null; error: Error | null }> {
    try {
      const timestamp = Date.now();
      const randomSuffix = Math.random().toString(36).substring(2, 8);
      const safeSlug = bannerSlug.replace(/[^a-zA-Z0-9_-]/g, '_');
      const storagePath = `banners/${safeSlug}/${timestamp}_${randomSuffix}.webp`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(storagePath, file, {
          contentType: file.type || 'image/webp',
          cacheControl: '31536000',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(storagePath);

      return {
        data: {
          storagePath,
          publicUrl: urlData.publicUrl,
        },
        error: null,
      };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Upload a category image to Supabase Storage
   */
  async uploadCategoryImage(
    file: Blob | File,
    categorySlug: string
  ): Promise<{ data: StorageUploadResult | null; error: Error | null }> {
    try {
      const timestamp = Date.now();
      const safeSlug = categorySlug.replace(/[^a-zA-Z0-9_-]/g, '_');
      const storagePath = `categories/${safeSlug}/${timestamp}.webp`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(storagePath, file, {
          contentType: file.type || 'image/webp',
          cacheControl: '31536000',
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(storagePath);

      return {
        data: {
          storagePath,
          publicUrl: urlData.publicUrl,
        },
        error: null,
      };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Delete multiple images from storage (Admin only)
   */
  async deleteProductImages(storagePaths: string[]): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!storagePaths || storagePaths.length === 0) return { success: true, error: null };
      const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove(storagePaths);

      if (error) throw error;
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },

  /**
   * Delete an image from storage (Admin only)
   */
  async deleteImage(storagePath: string): Promise<{ success: boolean; error: Error | null }> {
    try {
      const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([storagePath]);

      if (error) throw error;
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    }
  },

  /**
   * Helper to retrieve public URL for an existing storage path
   */
  getPublicUrl(storagePath: string): string {
    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);
    return data.publicUrl;
  },
};

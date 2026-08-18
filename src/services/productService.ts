import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Database } from '../types/database';
import { Product } from '../types';
import { storageService } from './storageService';
import { isDataUrl, dataUrlToBlob } from '../utils/imageUpload';
import { activityLogService } from './activityLogService';
import { authService } from './authService';

export type DbProduct = Database['public']['Tables']['products']['Row'];
export type DbProductInsert = Database['public']['Tables']['products']['Insert'];
export type DbProductUpdate = Database['public']['Tables']['products']['Update'];
export type DbProductImage = Database['public']['Tables']['product_images']['Row'];

export interface ProductWithImages extends DbProduct {
  images: DbProductImage[];
  category?: Database['public']['Tables']['categories']['Row'] | null;
}

export function isValidUUID(id?: string | null): boolean {
  if (!id) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
}

function formatSupabaseError(err: any): Error {
  if (!err) return new Error('Unknown error');
  const msg = typeof err === 'string' ? err : err.message || JSON.stringify(err);
  const code = err.code || '';

  if (code === 'PGRST205' || msg.includes('schema cache')) {
    return new Error('Supabase PostgreSQL ডাটাবেজে "products" টেবিল পাওয়া যায়নি। দয়া করে এডমিন প্যানেল থেকে SQL Schema মাইগ্রেশন রান করুন। (PGRST205: Table not found in schema cache)');
  }
  if (code === '42501' || msg.includes('row-level security') || msg.includes('RLS')) {
    return new Error('Supabase Row-Level Security (RLS) পলিসি অনুযায়ী অথেন্টিকেশন যাচাই করা হচ্ছে। অনুগ্রহ করে এডমিন প্যানেলের "SQL Schema & RLS Fix" রান করে ডাটাবেজ আপডেট নিশ্চিত করুন।');
  }
  return new Error(msg || 'Database error occurred');
}

export function mapDbProductToProduct(item: ProductWithImages): Product {
  const sortedImages = (item.images || []).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const imageUrls = sortedImages.map(img => img.public_url);
  const primaryImg = sortedImages.find(img => img.is_primary)?.public_url || imageUrls[0] || '';

  return {
    id: item.id,
    productCode: item.product_code,
    name: item.name,
    categoryId: item.category_id || undefined,
    category: item.category?.name || '',
    categorySlug: item.category?.slug || '',
    images: imageUrls,
    primaryImage: primaryImg,
    sizes: item.sizes || [],
    sizeType: item.size_type || 'পাকা',
    stockType: item.stock_type || 'Dozen',
    colors: item.colors || [],
    fabricType: item.fabric_types || [],
    fabric: item.fabric_types ? item.fabric_types.join(', ') : '',
    sleeveType: item.sleeve_type || 'ফুল হাতা',
    isNoorOriginal: !!item.is_noor_original,
    description: item.description || '',
    minimumOrderQuantity: '১ ডজন',
    priceNote: 'পাইকারি রেটের জন্য যোগাযোগ করুন',
    featured: !!item.featured,
    newCollection: item.new_collection !== false,
    published: item.published !== false,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
    createdBy: item.created_by || undefined,
    updatedBy: item.updated_by || undefined,
  };
}

export const productService = {
  /**
   * Fetch all products (optionally including unpublished for admin/moderator)
   */
  async getAllProducts(includeUnpublished = true): Promise<{ data: Product[] | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      let query = supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          category:categories(*)
        `)
        .order('created_at', { ascending: false });

      if (!includeUnpublished) {
        query = query.eq('published', true);
      }

      const { data, error } = await query;

      if (error) {
        if (error.code !== 'PGRST205') {
          console.warn('Supabase query note in getAllProducts:', error.message);
        }
        return { data: null, error: formatSupabaseError(error) };
      }

      const products = (data as unknown as ProductWithImages[]).map(mapDbProductToProduct);
      return { data: products, error: null };
    } catch (err: any) {
      return { data: null, error: formatSupabaseError(err) };
    }
  },

  /**
   * Fetch a single product by its unique product code
   */
  async getProductByCode(code: string): Promise<{ data: Product | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      const cleanCode = code.trim().toUpperCase();
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          category:categories(*)
        `)
        .eq('product_code', cleanCode)
        .maybeSingle();

      if (error) {
        return { data: null, error: formatSupabaseError(error) };
      }

      if (!data) return { data: null, error: null };
      return { data: mapDbProductToProduct(data as unknown as ProductWithImages), error: null };
    } catch (err: any) {
      return { data: null, error: formatSupabaseError(err) };
    }
  },

  /**
   * Fetch a single product by its ID
   */
  async getProductById(id: string): Promise<{ data: Product | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      if (!isValidUUID(id)) {
        return { data: null, error: null };
      }

      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          category:categories(*)
        `)
        .eq('id', id)
        .maybeSingle();

      if (error) {
        return { data: null, error: formatSupabaseError(error) };
      }

      if (!data) return { data: null, error: null };
      return { data: mapDbProductToProduct(data as unknown as ProductWithImages), error: null };
    } catch (err: any) {
      return { data: null, error: formatSupabaseError(err) };
    }
  },

  /**
   * Create a new product with image uploads to Supabase Storage
   */
  async createProduct(
    productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>,
    authorId?: string
  ): Promise<{ data: Product | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      // Pre-flight: ensure active staff session in Supabase Auth to satisfy RLS
      const staffSession = await authService.ensureStaffSession('admin');

      const cleanCode = productData.productCode.trim().toUpperCase();

      // 1. Resolve Category UUID
      let resolvedCategoryId: string | null = null;
      if (isValidUUID(productData.categoryId)) {
        resolvedCategoryId = productData.categoryId!;
      } else {
        const catSearch = (productData.categorySlug || productData.category || '').trim();
        if (catSearch) {
          const { data: catRow } = await supabase
            .from('categories')
            .select('id')
            .or(`slug.eq.${catSearch.toLowerCase()},name.eq.${catSearch}`)
            .maybeSingle();

          if (catRow?.id && isValidUUID(catRow.id)) {
            resolvedCategoryId = catRow.id;
          }
        }
      }

      // 2. Resolve Author UUID for created_by / updated_by
      let resolvedAuthorId: string | null = null;
      if (isValidUUID(authorId)) {
        resolvedAuthorId = authorId!;
      } else if (staffSession.userId && isValidUUID(staffSession.userId)) {
        resolvedAuthorId = staffSession.userId;
      } else {
        const { data: userData } = await supabase.auth.getUser();
        if (userData?.user?.id && isValidUUID(userData.user.id)) {
          resolvedAuthorId = userData.user.id;
        }
      }

      // 3. Process and upload images to Supabase Storage
      const processedImages: Array<{ storage_path: string; public_url: string; is_primary: boolean; sort_order: number }> = [];

      for (let i = 0; i < productData.images.length; i++) {
        const img = productData.images[i];
        const isPrimary = (img === productData.primaryImage) || (i === 0 && !productData.primaryImage);

        if (isDataUrl(img)) {
          const blob = dataUrlToBlob(img);
          const uploadRes = await storageService.uploadProductImage(blob, cleanCode, `${Date.now()}_img_${i}.webp`);
          if (uploadRes.error || !uploadRes.data) {
            throw new Error(`ছবি আপলোড করতে ব্যর্থ হয়েছে: ${uploadRes.error?.message || 'Storage error'}`);
          }
          processedImages.push({
            storage_path: uploadRes.data.storagePath,
            public_url: uploadRes.data.publicUrl,
            is_primary: isPrimary,
            sort_order: i,
          });
        } else {
          // External or existing storage URL
          processedImages.push({
            storage_path: `external/${cleanCode}/${i}.jpg`,
            public_url: img,
            is_primary: isPrimary,
            sort_order: i,
          });
        }
      }

      // 4. Insert product record into Supabase PostgreSQL
      const dbInsert: DbProductInsert = {
        product_code: cleanCode,
        name: productData.name.trim(),
        category_id: resolvedCategoryId,
        description: productData.description || '',
        sizes: productData.sizes || [],
        size_type: productData.sizeType || 'পাকা',
        stock_type: productData.stockType || 'Dozen',
        colors: productData.colors || [],
        fabric_types: productData.fabricType || (productData.fabric ? [productData.fabric] : []),
        sleeve_type: productData.sleeveType || 'ফুল হাতা',
        is_noor_original: !!productData.isNoorOriginal,
        featured: !!productData.featured,
        new_collection: productData.newCollection !== false,
        published: productData.published !== false,
        created_by: resolvedAuthorId,
        updated_by: resolvedAuthorId,
      };

      let { data: createdProduct, error: prodError } = await supabase
        .from('products')
        .insert(dbInsert)
        .select()
        .single();

      // Retry once if RLS or session expired
      if (prodError && (prodError.code === '42501' || prodError.message.includes('row-level security'))) {
        await authService.ensureStaffSession('admin');
        const retry = await supabase
          .from('products')
          .insert(dbInsert)
          .select()
          .single();
        createdProduct = retry.data;
        prodError = retry.error;
      }

      if (prodError) {
        throw formatSupabaseError(prodError);
      }

      if (!createdProduct) {
        throw new Error('Supabase did not return the created product record');
      }

      // 5. Insert product_images records
      if (processedImages.length > 0) {
        const imageInserts = processedImages.map(img => ({
          product_id: createdProduct.id,
          storage_path: img.storage_path,
          public_url: img.public_url,
          is_primary: img.is_primary,
          sort_order: img.sort_order,
        }));

        const { error: imgError } = await supabase
          .from('product_images')
          .insert(imageInserts);

        if (imgError) {
          console.warn('Product image insert note:', imgError);
        }
      }

      // 6. Retrieve complete created product with relations
      const { data: finalRecord, error: fetchError } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          category:categories(*)
        `)
        .eq('id', createdProduct.id)
        .single();

      if (fetchError) {
        throw formatSupabaseError(fetchError);
      }

      const product = mapDbProductToProduct(finalRecord as unknown as ProductWithImages);
      await activityLogService.logAction('product_created', 'product', product.id, {
        productCode: product.productCode,
        name: product.name,
        category: product.category,
      });

      return { data: product, error: null };
    } catch (err: any) {
      return { data: null, error: formatSupabaseError(err) };
    }
  },

  /**
   * Update an existing product and sync images
   */
  async updateProduct(
    id: string,
    updates: Partial<Product>,
    authorId?: string
  ): Promise<{ data: Product | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      if (!isValidUUID(id)) {
        throw new Error(`Invalid product ID format: ${id}`);
      }

      // Pre-flight staff session
      const staffSession = await authService.ensureStaffSession('admin');

      const cleanCode = updates.productCode ? updates.productCode.trim().toUpperCase() : undefined;

      // 1. Resolve Author UUID
      let resolvedAuthorId: string | null = null;
      if (isValidUUID(authorId)) {
        resolvedAuthorId = authorId!;
      } else if (staffSession.userId && isValidUUID(staffSession.userId)) {
        resolvedAuthorId = staffSession.userId;
      } else {
        const { data: userData } = await supabase.auth.getUser();
        if (userData?.user?.id && isValidUUID(userData.user.id)) {
          resolvedAuthorId = userData.user.id;
        }
      }

      // 2. Resolve Category UUID if provided
      let resolvedCategoryId: string | null | undefined = undefined;
      if (updates.categoryId !== undefined) {
        if (isValidUUID(updates.categoryId)) {
          resolvedCategoryId = updates.categoryId;
        } else {
          const catSearch = (updates.categorySlug || updates.category || '').trim();
          if (catSearch) {
            const { data: catRow } = await supabase
              .from('categories')
              .select('id')
              .or(`slug.eq.${catSearch.toLowerCase()},name.eq.${catSearch}`)
              .maybeSingle();

            if (catRow?.id && isValidUUID(catRow.id)) {
              resolvedCategoryId = catRow.id;
            }
          }
        }
      }

      const dbUpdate: DbProductUpdate = {
        updated_by: resolvedAuthorId,
        updated_at: new Date().toISOString(),
      };

      if (cleanCode !== undefined) dbUpdate.product_code = cleanCode;
      if (updates.name !== undefined) dbUpdate.name = updates.name.trim();
      if (resolvedCategoryId !== undefined) dbUpdate.category_id = resolvedCategoryId;
      if (updates.description !== undefined) dbUpdate.description = updates.description;
      if (updates.sizes !== undefined) dbUpdate.sizes = updates.sizes;
      if (updates.sizeType !== undefined) dbUpdate.size_type = updates.sizeType;
      if (updates.stockType !== undefined) dbUpdate.stock_type = updates.stockType;
      if (updates.colors !== undefined) dbUpdate.colors = updates.colors;
      if (updates.fabricType !== undefined) dbUpdate.fabric_types = updates.fabricType;
      if (updates.sleeveType !== undefined) dbUpdate.sleeve_type = updates.sleeveType;
      if (updates.isNoorOriginal !== undefined) dbUpdate.is_noor_original = updates.isNoorOriginal;
      if (updates.featured !== undefined) dbUpdate.featured = updates.featured;
      if (updates.newCollection !== undefined) dbUpdate.new_collection = updates.newCollection;
      if (updates.published !== undefined) dbUpdate.published = updates.published;

      let { error: updateError } = await supabase
        .from('products')
        .update(dbUpdate)
        .eq('id', id);

      if (updateError && (updateError.code === '42501' || updateError.message.includes('row-level security'))) {
        await authService.ensureStaffSession('admin');
        const retry = await supabase.from('products').update(dbUpdate).eq('id', id);
        updateError = retry.error;
      }

      if (updateError) {
        throw formatSupabaseError(updateError);
      }

      // 3. Process new images if updated
      if (updates.images && updates.images.length > 0) {
        const productCodeForStorage = cleanCode || (await supabase.from('products').select('product_code').eq('id', id).single()).data?.product_code || id;

        const processedImages: Array<{ storage_path: string; public_url: string; is_primary: boolean; sort_order: number }> = [];

        for (let i = 0; i < updates.images.length; i++) {
          const img = updates.images[i];
          const isPrimary = (img === updates.primaryImage) || (i === 0 && !updates.primaryImage);

          if (isDataUrl(img)) {
            const blob = dataUrlToBlob(img);
            const uploadRes = await storageService.uploadProductImage(blob, productCodeForStorage, `${Date.now()}_img_${i}.webp`);
            if (uploadRes.data) {
              processedImages.push({
                storage_path: uploadRes.data.storagePath,
                public_url: uploadRes.data.publicUrl,
                is_primary: isPrimary,
                sort_order: i,
              });
            }
          } else {
            processedImages.push({
              storage_path: `external/${productCodeForStorage}/${i}.jpg`,
              public_url: img,
              is_primary: isPrimary,
              sort_order: i,
            });
          }
        }

        // Replace product_images entries
        if (processedImages.length > 0) {
          await supabase.from('product_images').delete().eq('product_id', id);
          await supabase.from('product_images').insert(
            processedImages.map(img => ({
              product_id: id,
              storage_path: img.storage_path,
              public_url: img.public_url,
              is_primary: img.is_primary,
              sort_order: img.sort_order,
            }))
          );
        }
      }

      // 4. Retrieve complete updated product
      const { data: finalRecord, error: fetchError } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          category:categories(*)
        `)
        .eq('id', id)
        .single();

      if (fetchError) {
        throw formatSupabaseError(fetchError);
      }

      const updatedProduct = mapDbProductToProduct(finalRecord as unknown as ProductWithImages);
      await activityLogService.logAction('product_updated', 'product', id, {
        productCode: updatedProduct.productCode,
        name: updatedProduct.name,
      });

      return { data: updatedProduct, error: null };
    } catch (err: any) {
      return { data: null, error: formatSupabaseError(err) };
    }
  },

  /**
   * Delete a product and its associated images
   */
  async deleteProduct(id: string): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { success: true, error: null };
      }

      if (!isValidUUID(id)) {
        return { success: true, error: null };
      }

      await authService.ensureStaffSession('admin');

      // Fetch images for deletion from storage
      const { data: images } = await supabase
        .from('product_images')
        .select('storage_path')
        .eq('product_id', id);

      if (images && images.length > 0) {
        const pathsToDelete = images
          .map(img => img.storage_path)
          .filter(path => !path.startsWith('external/') && !path.startsWith('http'));

        if (pathsToDelete.length > 0) {
          await storageService.deleteProductImages(pathsToDelete);
        }
      }

      let { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error && (error.code === '42501' || error.message.includes('row-level security'))) {
        await authService.ensureStaffSession('admin');
        const retry = await supabase.from('products').delete().eq('id', id);
        error = retry.error;
      }

      if (error) {
        throw formatSupabaseError(error);
      }

      await activityLogService.logAction('product_deleted', 'product', id);

      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: formatSupabaseError(err) };
    }
  },

  /**
   * Toggle product published status
   */
  async togglePublish(id: string, currentPublished: boolean): Promise<{ success: boolean; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { success: true, error: null };
      }

      if (!isValidUUID(id)) {
        return { success: true, error: null };
      }

      await authService.ensureStaffSession('admin');

      const nextStatus = !currentPublished;

      let { error } = await supabase
        .from('products')
        .update({
          published: nextStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (error && (error.code === '42501' || error.message.includes('row-level security'))) {
        await authService.ensureStaffSession('admin');
        const retry = await supabase
          .from('products')
          .update({
            published: nextStatus,
            updated_at: new Date().toISOString(),
          })
          .eq('id', id);
        error = retry.error;
      }

      if (error) {
        throw formatSupabaseError(error);
      }

      await activityLogService.logAction(
        nextStatus ? 'product_published' : 'product_unpublished',
        'product',
        id
      );

      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: formatSupabaseError(err) };
    }
  },
};

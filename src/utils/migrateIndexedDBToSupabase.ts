import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  dbGetAllProducts,
  dbGetAllCategories,
  dbGetSettings,
} from './db';
import { storageService } from '../services/storageService';
import { isDataUrl, dataUrlToBlob } from './imageUpload';
import type { DbProductInsert } from '../services/productService';
import type { DbCategoryInsert } from '../services/categoryService';

export interface MigrationReport {
  success: boolean;
  categoriesFound: number;
  categoriesMigrated: number;
  categoriesSkipped: number;
  productsFound: number;
  productsMigrated: number;
  productsSkipped: number;
  imagesFound: number;
  imagesUploaded: number;
  imagesFailed: number;
  settingsMigrated: boolean;
  errors: string[];
  logs: string[];
}

export async function runIndexedDBToSupabaseMigration(): Promise<MigrationReport> {
  const report: MigrationReport = {
    success: false,
    categoriesFound: 0,
    categoriesMigrated: 0,
    categoriesSkipped: 0,
    productsFound: 0,
    productsMigrated: 0,
    productsSkipped: 0,
    imagesFound: 0,
    imagesUploaded: 0,
    imagesFailed: 0,
    settingsMigrated: false,
    errors: [],
    logs: [],
  };

  if (!isSupabaseConfigured()) {
    report.errors.push('Supabase credentials are not configured in environment variables.');
    return report;
  }

  report.logs.push('Starting IndexedDB to Supabase Migration...');

  try {
    // 1. Fetch all data from IndexedDB
    const [localProducts, localCategories, localSettings] = await Promise.all([
      dbGetAllProducts(),
      dbGetAllCategories(),
      dbGetSettings(),
    ]);

    report.categoriesFound = localCategories ? localCategories.length : 0;
    report.productsFound = localProducts ? localProducts.length : 0;
    report.logs.push(`Found ${report.categoriesFound} categories and ${report.productsFound} products in IndexedDB.`);

    // 2. Fetch existing categories in Supabase to prevent duplicates
    const { data: existingSupabaseCategories, error: catFetchError } = await supabase
      .from('categories')
      .select('id, name, slug');

    if (catFetchError) {
      report.errors.push(`Failed to read Supabase categories: ${catFetchError.message}`);
    }

    const categoryMap = new Map<string, string>(); // slug -> Supabase id

    if (existingSupabaseCategories) {
      existingSupabaseCategories.forEach(cat => {
        categoryMap.set(cat.slug, cat.id);
        categoryMap.set(cat.name, cat.id);
      });
    }

    // 3. Migrate Categories
    if (localCategories && localCategories.length > 0) {
      for (const cat of localCategories) {
        const slug = cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9\u0980-\u09FF]+/g, '-').replace(/(^-|-$)/g, '');
        if (categoryMap.has(slug) || categoryMap.has(cat.name)) {
          report.categoriesSkipped++;
          report.logs.push(`Category "${cat.name}" already exists in Supabase. Skipped.`);
        } else {
          const insertPayload: DbCategoryInsert = {
            name: cat.name.trim(),
            slug,
            image_url: cat.image || '',
            description: cat.description || '',
            active: cat.active !== false,
          };

          const { data: createdCat, error: catInsertError } = await supabase
            .from('categories')
            .insert(insertPayload)
            .select()
            .single();

          if (catInsertError || !createdCat) {
            report.errors.push(`Error migrating category "${cat.name}": ${catInsertError?.message || 'Unknown'}`);
          } else {
            categoryMap.set(slug, createdCat.id);
            categoryMap.set(cat.name, createdCat.id);
            report.categoriesMigrated++;
            report.logs.push(`Migrated category "${cat.name}" -> ID ${createdCat.id}`);
          }
        }
      }
    }

    // 4. Fetch existing products in Supabase to avoid duplicates
    const { data: existingSupabaseProducts, error: prodFetchError } = await supabase
      .from('products')
      .select('id, product_code');

    if (prodFetchError) {
      report.errors.push(`Failed to read existing Supabase products: ${prodFetchError.message}`);
    }

    const existingCodes = new Set<string>();
    if (existingSupabaseProducts) {
      existingSupabaseProducts.forEach(p => existingCodes.add(p.product_code.trim().toUpperCase()));
    }

    // 5. Migrate Products & Images
    if (localProducts && localProducts.length > 0) {
      for (const prod of localProducts) {
        const cleanCode = prod.productCode.trim().toUpperCase();
        if (existingCodes.has(cleanCode)) {
          report.productsSkipped++;
          report.logs.push(`Product "${cleanCode}" (${prod.name}) already exists in Supabase. Skipped.`);
          continue;
        }

        // Match category ID
        let matchedCatId: string | null = null;
        if (prod.categorySlug && categoryMap.has(prod.categorySlug)) {
          matchedCatId = categoryMap.get(prod.categorySlug) || null;
        } else if (prod.category && categoryMap.has(prod.category)) {
          matchedCatId = categoryMap.get(prod.category) || null;
        }

        // Process images (upload dataUrls to Supabase Storage)
        const processedImages: Array<{ storage_path: string; public_url: string; is_primary: boolean; sort_order: number }> = [];
        const prodImages = prod.images && prod.images.length > 0 ? prod.images : (prod.primaryImage ? [prod.primaryImage] : []);

        for (let i = 0; i < prodImages.length; i++) {
          const imgStr = prodImages[i];
          report.imagesFound++;
          const isPrimary = (imgStr === prod.primaryImage) || (i === 0 && !prod.primaryImage);

          if (isDataUrl(imgStr)) {
            try {
              const blob = dataUrlToBlob(imgStr);
              const uploadRes = await storageService.uploadProductImage(
                blob,
                cleanCode,
                `migration_${Date.now()}_${i}.webp`
              );

              if (uploadRes.data && !uploadRes.error) {
                processedImages.push({
                  storage_path: uploadRes.data.storagePath,
                  public_url: uploadRes.data.publicUrl,
                  is_primary: isPrimary,
                  sort_order: i,
                });
                report.imagesUploaded++;
              } else {
                report.imagesFailed++;
                report.errors.push(`Failed to upload image ${i + 1} for ${cleanCode}: ${uploadRes.error?.message}`);
              }
            } catch (err: any) {
              report.imagesFailed++;
              report.errors.push(`Error processing image ${i + 1} for ${cleanCode}: ${err.message}`);
            }
          } else {
            // Standard URL (Unsplash or external)
            processedImages.push({
              storage_path: `external/${cleanCode}/${i}.jpg`,
              public_url: imgStr,
              is_primary: isPrimary,
              sort_order: i,
            });
            report.imagesUploaded++;
          }
        }

        // Insert product
        const insertPayload: DbProductInsert = {
          product_code: cleanCode,
          name: prod.name.trim(),
          category_id: matchedCatId,
          description: prod.description || '',
          sizes: prod.sizes || [],
          size_type: prod.sizeType || 'পাকা',
          stock_type: prod.stockType || 'Dozen',
          colors: prod.colors || [],
          fabric_types: prod.fabricType || (prod.fabric ? [prod.fabric] : []),
          sleeve_type: prod.sleeveType || 'ফুল হাতা',
          is_noor_original: !!prod.isNoorOriginal,
          featured: !!prod.featured,
          new_collection: prod.newCollection !== false,
          published: prod.published !== false,
          created_by: prod.createdBy || 'migration',
          updated_by: prod.updatedBy || 'migration',
        };

        const { data: createdProduct, error: prodInsertError } = await supabase
          .from('products')
          .insert(insertPayload)
          .select()
          .single();

        if (prodInsertError || !createdProduct) {
          report.errors.push(`Failed to insert product "${cleanCode}": ${prodInsertError?.message || 'Unknown'}`);
          continue;
        }

        // Insert product images
        if (processedImages.length > 0) {
          const imageInserts = processedImages.map(img => ({
            product_id: createdProduct.id,
            storage_path: img.storage_path,
            public_url: img.public_url,
            is_primary: img.is_primary,
            sort_order: img.sort_order,
          }));

          const { error: imgInsertError } = await supabase
            .from('product_images')
            .insert(imageInserts);

          if (imgInsertError) {
            report.errors.push(`Failed to link images for product "${cleanCode}": ${imgInsertError.message}`);
          }
        }

        existingCodes.add(cleanCode);
        report.productsMigrated++;
        report.logs.push(`Successfully migrated product "${cleanCode}" with ${processedImages.length} images.`);
      }
    }

    // 6. Migrate Settings
    if (localSettings) {
      const { error: settingsError } = await supabase
        .from('business_settings')
        .upsert({
          id: 1,
          business_name: localSettings.businessName,
          tagline: localSettings.tagline,
          phone: localSettings.phone,
          phone_raw: localSettings.phoneRaw,
          whatsapp: localSettings.whatsapp,
          whatsapp_raw: localSettings.whatsappRaw,
          email: localSettings.email,
          address: localSettings.address,
          market_location: localSettings.marketLocation,
          opening_hours: localSettings.openingHours,
          announcement: localSettings.announcement,
          footer_text: localSettings.footerText,
          logo_url: localSettings.logoUrl,
          favicon_url: localSettings.faviconUrl,
          primary_color: localSettings.primaryColor,
          secondary_color: localSettings.secondaryColor,
          updated_at: new Date().toISOString(),
        });

      if (settingsError) {
        report.errors.push(`Settings migration error: ${settingsError.message}`);
      } else {
        report.settingsMigrated = true;
        report.logs.push('Business settings migrated successfully.');
      }
    }

    report.success = report.errors.length === 0 || report.productsMigrated > 0;
    report.logs.push(`Migration finished. Products: ${report.productsMigrated}/${report.productsFound} migrated, Categories: ${report.categoriesMigrated}/${report.categoriesFound} migrated.`);
    return report;
  } catch (err: any) {
    report.errors.push(`Unexpected migration failure: ${err.message || String(err)}`);
    return report;
  }
}

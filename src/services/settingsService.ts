import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Database } from '../types/database';
import { BusinessSettings } from '../types';
import { initialBusinessSettings } from '../data/initialData';
import { activityLogService } from './activityLogService';
import { authService } from './authService';

export type DbSettings = Database['public']['Tables']['business_settings']['Row'];
export type DbSettingsUpdate = Database['public']['Tables']['business_settings']['Update'];

export function mapDbSettingsToBusinessSettings(db: DbSettings): BusinessSettings {
  return {
    ...initialBusinessSettings,
    businessName: db.business_name || initialBusinessSettings.businessName,
    businessNameBn: db.business_name || initialBusinessSettings.businessNameBn,
    businessNameEn: initialBusinessSettings.businessNameEn,
    proprietor: initialBusinessSettings.proprietor,
    bkashNumber: initialBusinessSettings.bkashNumber,
    businessType: initialBusinessSettings.businessType,
    productTypes: initialBusinessSettings.productTypes,
    tagline: db.tagline || initialBusinessSettings.tagline,
    phone: db.phone || initialBusinessSettings.phone,
    phoneRaw: db.phone_raw || (db.phone ? db.phone.replace(/[^0-9]/g, '') : initialBusinessSettings.phoneRaw),
    whatsapp: db.whatsapp || initialBusinessSettings.whatsapp,
    whatsappRaw: db.whatsapp_raw || (db.whatsapp ? db.whatsapp.replace(/[^0-9]/g, '') : initialBusinessSettings.whatsappRaw),
    email: db.email || initialBusinessSettings.email,
    address: db.address || initialBusinessSettings.address,
    marketLocation: db.market_location || initialBusinessSettings.marketLocation,
    openingHours: db.opening_hours || initialBusinessSettings.openingHours,
    announcement: db.announcement || initialBusinessSettings.announcement,
    footerText: db.footer_text || initialBusinessSettings.footerText,
    logoUrl: db.logo_url !== null && db.logo_url !== undefined ? db.logo_url : initialBusinessSettings.logoUrl,
    faviconUrl: db.favicon_url !== null && db.favicon_url !== undefined ? db.favicon_url : initialBusinessSettings.faviconUrl,
    primaryColor: db.primary_color || initialBusinessSettings.primaryColor,
    secondaryColor: db.secondary_color || initialBusinessSettings.secondaryColor,
  };
}

export const settingsService = {
  /**
   * Fetch singleton business settings
   */
  async getSettings(): Promise<{ data: BusinessSettings | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: null, error: new Error('Supabase is not configured') };
      }

      const { data, error } = await supabase
        .from('business_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      if (error) {
        if (error.code === 'PGRST205' || error.message?.includes('schema cache')) {
          return { data: null, error: null };
        }
        throw error;
      }
      if (!data) return { data: null, error: null };
      return { data: mapDbSettingsToBusinessSettings(data), error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },

  /**
   * Update business settings (Admin only)
   */
  async updateSettings(updates: Partial<BusinessSettings>): Promise<{ data: BusinessSettings | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured');
      }

      await authService.ensureStaffSession('admin');

      const phoneRaw = updates.phone ? updates.phone.replace(/[^0-9]/g, '') : updates.phoneRaw;
      const whatsappRaw = updates.whatsapp ? updates.whatsapp.replace(/[^0-9]/g, '') : updates.whatsappRaw;

      const dbUpdate: DbSettingsUpdate = {
        updated_at: new Date().toISOString(),
      };

      if (updates.businessName !== undefined) dbUpdate.business_name = updates.businessName;
      if (updates.tagline !== undefined) dbUpdate.tagline = updates.tagline;
      if (updates.phone !== undefined) dbUpdate.phone = updates.phone;
      if (phoneRaw !== undefined) dbUpdate.phone_raw = phoneRaw;
      if (updates.whatsapp !== undefined) dbUpdate.whatsapp = updates.whatsapp;
      if (whatsappRaw !== undefined) dbUpdate.whatsapp_raw = whatsappRaw;
      if (updates.email !== undefined) dbUpdate.email = updates.email;
      if (updates.address !== undefined) dbUpdate.address = updates.address;
      if (updates.marketLocation !== undefined) dbUpdate.market_location = updates.marketLocation;
      if (updates.openingHours !== undefined) dbUpdate.opening_hours = updates.openingHours;
      if (updates.announcement !== undefined) dbUpdate.announcement = updates.announcement;
      if (updates.footerText !== undefined) dbUpdate.footer_text = updates.footerText;
      if (updates.logoUrl !== undefined) dbUpdate.logo_url = updates.logoUrl;
      if (updates.faviconUrl !== undefined) dbUpdate.favicon_url = updates.faviconUrl;
      if (updates.primaryColor !== undefined) dbUpdate.primary_color = updates.primaryColor;
      if (updates.secondaryColor !== undefined) dbUpdate.secondary_color = updates.secondaryColor;

      const { data, error } = await supabase
        .from('business_settings')
        .upsert({ id: 1, ...dbUpdate })
        .select()
        .single();

      if (error) throw error;

      await activityLogService.logAction('settings_updated', 'settings', '1', {
        businessName: updates.businessName,
        phone: updates.phone,
        whatsapp: updates.whatsapp,
      });

      return { data: mapDbSettingsToBusinessSettings(data), error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  },
};



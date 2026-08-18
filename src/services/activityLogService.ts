import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Database } from '../types/database';

export type DbActivityLog = Database['public']['Tables']['activity_logs']['Row'];

export interface ActivityLogItem {
  id: string;
  userId: string | null;
  action: string;
  entityType: string | null;
  entityId: string | null;
  metadata: any;
  createdAt: string;
}

export const activityLogService = {
  /**
   * Fetch recent activity logs (Admin only)
   */
  async getRecentLogs(limit = 50): Promise<{ data: ActivityLogItem[] | null; error: Error | null }> {
    try {
      if (!isSupabaseConfigured()) {
        return { data: [], error: null };
      }

      const { data, error } = await supabase
        .from('activity_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        if (error.code === 'PGRST205' || error.message?.includes('schema cache')) {
          return { data: [], error: null };
        }
        return { data: null, error: new Error(error.message) };
      }

      const logs: ActivityLogItem[] = (data || []).map(row => ({
        id: row.id,
        userId: row.user_id,
        action: row.action,
        entityType: row.entity_type,
        entityId: row.entity_id,
        metadata: row.metadata,
        createdAt: row.created_at,
      }));

      return { data: logs, error: null };
    } catch (err: any) {
      return { data: [], error: null };
    }
  },

  /**
   * Record a new administrative activity log
   */
  async logAction(
    action: string,
    entityType?: string,
    entityId?: string,
    metadata: any = {}
  ): Promise<void> {
    try {
      if (!isSupabaseConfigured()) return;

      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id || null;

      // Filter out any password or sensitive keys from metadata
      const cleanMetadata = { ...metadata };
      delete cleanMetadata.password;
      delete cleanMetadata.adminPassword;
      delete cleanMetadata.modPassword;

      await supabase.from('activity_logs').insert({
        user_id: userId,
        action,
        entity_type: entityType || null,
        entity_id: entityId || null,
        metadata: cleanMetadata,
      });
    } catch (err) {
      // Do not throw on logging errors
      console.warn('Activity log record note:', err);
    }
  },
};

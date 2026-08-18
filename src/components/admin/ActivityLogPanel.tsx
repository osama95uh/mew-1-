import React, { useState } from 'react';
import { 
  Activity, 
  RefreshCw, 
  Clock, 
  Search, 
  Filter, 
  Package, 
  Layers, 
  Settings, 
  Image as ImageIcon,
  User
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { ActivityLog } from '../../types';

export const ActivityLogPanel: React.FC = () => {
  const { activityLogs, refreshActivityLogs } = useCatalog();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEntity, setFilterEntity] = useState<string>('all');

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshActivityLogs();
    setIsRefreshing(false);
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'product_created':
        return { label: 'নতুন প্রোডাক্ট', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'product_updated':
        return { label: 'প্রোডাক্ট আপডেট', color: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'product_deleted':
        return { label: 'প্রোডাক্ট ডিলিট', color: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'product_published':
        return { label: 'পাবলিশড (লাইভ)', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'product_unpublished':
        return { label: 'ড্রাফট (হাইড)', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'category_created':
        return { label: 'ক্যাটাগরি তৈরি', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'category_updated':
        return { label: 'ক্যাটাগরি আপডেট', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'category_deleted':
        return { label: 'ক্যাটাগরি ডিলিট', color: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'banner_created':
        return { label: 'ব্যানার যোগ', color: 'bg-orange-50 text-orange-700 border-orange-200' };
      case 'banner_updated':
        return { label: 'ব্যানার আপডেট', color: 'bg-orange-50 text-orange-700 border-orange-200' };
      case 'banner_deleted':
        return { label: 'ব্যানার ডিলিট', color: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'settings_updated':
        return { label: 'সাইট সেটিংস আপডেট', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'homepage_section_created':
        return { label: 'হোমপেজ সেকশন তৈরি', color: 'bg-teal-50 text-teal-700 border-teal-200' };
      case 'homepage_section_updated':
        return { label: 'হোমপেজ সেকশন আপডেট', color: 'bg-teal-50 text-teal-700 border-teal-200' };
      case 'homepage_section_deleted':
        return { label: 'হোমপেজ সেকশন ডিলিট', color: 'bg-rose-50 text-rose-700 border-rose-200' };
      default:
        return { label: action.replace(/_/g, ' '), color: 'bg-slate-100 text-slate-700 border-slate-200' };
    }
  };

  const getEntityIcon = (entityType: string | null) => {
    switch (entityType) {
      case 'product': return <Package className="w-4 h-4 text-blue-500" />;
      case 'category': return <Layers className="w-4 h-4 text-purple-500" />;
      case 'banner': return <ImageIcon className="w-4 h-4 text-orange-500" />;
      case 'settings': return <Settings className="w-4 h-4 text-indigo-500" />;
      default: return <Activity className="w-4 h-4 text-slate-400" />;
    }
  };

  const filteredLogs = activityLogs.filter(log => {
    if (filterEntity !== 'all' && log.entityType !== filterEntity) return false;
    if (!searchTerm.trim()) return true;

    const term = searchTerm.toLowerCase();
    const actionMatch = log.action.toLowerCase().includes(term);
    const metaMatch = log.metadata ? JSON.stringify(log.metadata).toLowerCase().includes(term) : false;
    return actionMatch || metaMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#FF5000]" />
            <span>অ্যাডমিন অ্যাক্টিভিটি অডিট লগ</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            ক্যাটালগ, প্রোডাক্ট, ক্যাটাগরি ও সাইট সেটিংস পরিবর্তনের সম্পূর্ণ হিস্ট্রি
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all self-start sm:self-auto disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'রিফ্রেশ হচ্ছে...' : 'লগ রিফ্রেশ করুন'}</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="লগ সার্চ করুন (প্রোডাক্ট কোড, অ্যাকশন ইত্যাদি)..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#FF5000]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={filterEntity}
            onChange={e => setFilterEntity(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#FF5000]"
          >
            <option value="all">সকল এনটিটি</option>
            <option value="product">প্রোডাক্ট (Product)</option>
            <option value="category">ক্যাটাগরি (Category)</option>
            <option value="banner">ব্যানার (Banner)</option>
            <option value="settings">সেটিংস (Settings)</option>
          </select>
        </div>
      </div>

      {/* Logs Table / List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filteredLogs.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            কোনো অ্যাক্টিভিটি লগ পাওয়া যায়নি
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredLogs.map(log => {
              const badge = getActionBadge(log.action);
              const date = new Date(log.createdAt);
              const formattedDate = date.toLocaleDateString('bn-BD', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });
              const formattedTime = date.toLocaleTimeString('bn-BD', {
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div key={log.id} className="p-4 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <div className="p-2 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
                      {getEntityIcon(log.entityType)}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badge.color}`}>
                          {badge.label}
                        </span>
                        {log.entityType && (
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono uppercase">
                            {log.entityType}
                          </span>
                        )}
                      </div>

                      {log.metadata && (
                        <div className="text-xs text-slate-700 mt-1 font-medium">
                          {log.metadata.productCode && (
                            <span>কোড: <strong className="font-mono">{log.metadata.productCode}</strong> </span>
                          )}
                          {log.metadata.name && (
                            <span className="text-slate-600">({log.metadata.name}) </span>
                          )}
                          {log.metadata.title && !log.metadata.productCode && (
                            <span>শিরোনাম: {log.metadata.title}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-400 shrink-0 self-end sm:self-auto">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formattedDate}, {formattedTime}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

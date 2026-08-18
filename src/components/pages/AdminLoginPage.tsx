import React, { useState } from 'react';
import { Lock, KeyRound, ArrowRight, ShieldCheck, User, ShieldAlert } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';

export const AdminLoginPage: React.FC = () => {
  const { login, navigateTo } = useCatalog();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError('অনুগ্রহ করে পাসওয়ার্ড দিন');
      return;
    }

    const result = await login(password, username);
    if (result.success) {
      navigateTo({ type: 'admin-dashboard' });
    } else {
      setError(result.error || 'ভুল ইউজারনেম বা পাসওয়ার্ড');
    }
  };

  const handleQuickFill = (role: 'admin' | 'moderator') => {
    if (role === 'admin') {
      setUsername('admin');
      setPassword('admin');
    } else {
      setUsername('moderator');
      setPassword('mod');
    }
    setError('');
  };

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-10">
      <div className="bg-white max-w-md w-full rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-orange-400 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
            অ্যাডমিন ও মডারেটর লগইন
          </h1>
          <p className="text-xs text-slate-500">
            পোশাকের লট, ছবি আপলোড, ক্যাটাগরি এবং ওয়েবসাইট সেটিংস পরিচালনা করুন
          </p>
        </div>

        {/* Quick Role Fill Selector */}
        <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleQuickFill('admin')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
              username === 'admin'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-transparent text-slate-600 hover:bg-slate-200'
            }`}
          >
            Full Access Admin
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('moderator')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
              username === 'moderator'
                ? 'bg-[#FF5000] text-white shadow-xs'
                : 'bg-transparent text-slate-600 hover:bg-slate-200'
            }`}
          >
            Product Moderator
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              ইউজারনেম / রোল (Username)
            </label>
            <div className="relative">
              <input
                id="admin-username-input"
                type="text"
                required
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="যেমন: admin বা moderator"
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-[#FF5000] focus:ring-2 focus:ring-[#FF5000]/20 outline-none transition-all font-medium"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              পাসওয়ার্ড (Password)
            </label>
            <div className="relative">
              <input
                id="admin-password-input"
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="পাসওয়ার্ড লিখুন"
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-[#FF5000] focus:ring-2 focus:ring-[#FF5000]/20 outline-none transition-all"
              />
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <div className="text-[11px] text-slate-400 mt-1.5 space-y-0.5">
              <p>• অ্যাডমিন: <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono font-bold">admin</code> (পাস: <code className="font-mono">admin</code>)</p>
              <p>• মডারেটর: <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono font-bold">moderator</code> (পাস: <code className="font-mono">mod</code>)</p>
            </div>
          </div>

          <button
            id="btn-admin-submit-login"
            type="submit"
            className="w-full py-2.5 bg-[#FF5000] hover:bg-[#E62E04] active:scale-[0.99] text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <span>ড্যাশবোর্ডে প্রবেশ করুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <button
            onClick={() => navigateTo({ type: 'home' })}
            className="text-[#FF5000] hover:underline font-bold"
          >
            &larr; ক্যাটালগে ফিরে যান
          </button>
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            রোল-বেজড অ্যাক্সেস
          </span>
        </div>

      </div>
    </div>
  );
};

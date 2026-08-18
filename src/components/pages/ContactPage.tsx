import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  Store,
  CheckCircle2,
  Navigation,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink } from '../../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const { settings } = useCatalog();
  const st = settings.siteTexts || {};

  const [shopName, setShopName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [city, setCity] = useState('');
  const [inquiryType, setInquiryType] = useState('পাইকারি ক্যাটালগ ও প্রাইজ লিস্ট');
  const [customNotes, setCustomNotes] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `আসসালামু আলাইকুম ${settings.businessName},\n\n*পাইকারি তথ্যের জন্য বার্তা:*\n🏬 দোকানের নাম: ${shopName || 'কাপড়ের দোকান'}\n📍 শহর/মার্কেট: ${city || 'উল্লেখ নেই'}\n📱 মোবাইল/হোয়াটসঅ্যাপ: ${ownerPhone || 'উল্লেখ নেই'}\n📋 অনুসন্ধানের বিষয়: ${inquiryType}\n📝 বিস্তারিত: ${customNotes || 'পোশাকের পাইকারি দর ও ক্যাটালগ পাঠাবেন।'}`;

    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
    setIsSent(true);
  };

  return (
    <div className="space-y-6 sm:space-y-10 pb-16 max-w-5xl mx-auto px-2 sm:px-0">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-black text-white rounded-2xl p-6 sm:p-10 shadow-md border border-orange-900/40">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
            {st.contactBannerBadge || `${settings.businessName} • পাইকারি শো-রুম ও হেল্পলাইন`}
          </span>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold mt-1 text-white">
            {st.contactBannerTitle || "যোগাযোগ ও কাস্টমার সাপোর্ট"}
          </h1>
          <p className="mt-2 text-xs sm:text-base text-slate-300">
            {st.contactBannerSubtitle || "পাইকারি রেট, প্রোডাক্ট কোড কনফার্মেশন, আন্তর্জাতিক কাস্টম সোর্সিং এবং শো-রুম স্যাম্পল পরিদর্শনের জন্য সরাসরি যোগাযোগ করুন।"}
          </p>
        </div>
      </div>

      {/* 3 Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {/* WhatsApp Direct */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 fill-current" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              {st.contactWhatsAppHelpdeskTitle || "হোয়াটসঅ্যাপ হেল্পডেস্ক"}
            </h3>
            <p className="text-xs text-slate-500">
              {st.contactWhatsAppHelpdeskDesc || "তাৎক্ষণিক রেট, ভিডিও স্যাম্পল ও ক্যাটালগ তথ্য পেতে নক দিন।"}
            </p>
            <p className="text-sm font-bold text-slate-900">{settings.whatsapp}</p>
          </div>
          <a
            href={createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, `আসসালামু আলাইকুম ${settings.businessName}, আমি পোশাকের পাইকারি রেট ও সোর্সিং সম্পর্কে জানতে চাই।`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-2xs"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>হোয়াটসঅ্যাপে মেসেজ পাঠান</span>
          </a>
        </div>

        {/* Direct Phone Call */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#FF5000] flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              {st.contactHotlineTitle || "শো-রুম হটলাইন"}
            </h3>
            <p className="text-xs text-slate-500">
              {st.contactHotlineDesc || "সরাসরি আমাদের পাইকারি প্রতিনিধির সাথে কথা বলুন।"}
            </p>
            <p className="text-sm font-bold text-slate-900">{settings.phone}</p>
          </div>
          <a
            href={`tel:${settings.phoneRaw || settings.phone}`}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-2xs"
          >
            <Phone className="w-4 h-4" />
            <span>সরাসরি কল করুন</span>
          </a>
        </div>

        {/* Email & Support */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              {st.contactEmailTitle || "অফিশিয়াল ইমেইল"}
            </h3>
            <p className="text-xs text-slate-500">
              {st.contactEmailDesc || "কর্পোরেট অর্ডার ও বড় বাল্ক সাপ্লাই সংক্রান্ত তথ্যের জন্য।"}
            </p>
            <p className="text-sm font-bold text-slate-900 truncate">{settings.email}</p>
          </div>
          <a
            href={`mailto:${settings.email}`}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>ইমেইল পাঠান</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Form + Address/Map Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Left Column: Direct Shop Owner Inquiry Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
              {st.contactFormTitle || "পাইকারি তথ্যের ফরম পূরণ করুন"}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {st.contactFormSubtitle || "নিচের ঘরে আপনার দোকানের তথ্য দিলে সরাসরি হোয়াটসঅ্যাপে মেসেজ তৈরি হবে"}
            </p>
          </div>

          <form onSubmit={handleSubmitInquiry} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  দোকান / ব্যবসার নাম *
                </label>
                <input
                  type="text"
                  required
                  value={shopName}
                  onChange={e => setShopName(e.target.value)}
                  placeholder="যেমন: আল-মদিনা বুটিক"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#FF5000] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  শহর / মার্কেটের ঠিকানা *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="যেমন: ইসলামপুর, ঢাকা"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#FF5000] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  মোবাইল / হোয়াটসঅ্যাপ নম্বর
                </label>
                <input
                  type="tel"
                  value={ownerPhone}
                  onChange={e => setOwnerPhone(e.target.value)}
                  placeholder="০১৮৬৩..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#FF5000] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  কী ধরনের পোশাক প্রয়োজন?
                </label>
                <select
                  value={inquiryType}
                  onChange={e => setInquiryType(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#FF5000] outline-none font-bold text-slate-800"
                >
                  <option value="পাইকারি ক্যাটালগ ও প্রাইজ লিস্ট">পাইকারি প্রাইজ লিস্ট ও ক্যাটালগ</option>
                  <option value="দুবাই আবায়া ও বোরকা পাইকারি">দুবাই আবায়া ও বোরকা পাইকারি</option>
                  <option value="সৌদি ও আমিরাতি জুব্বা বাল্ক">সৌদি ও আমিরাতি জুব্বা বাল্ক</option>
                  <option value="খিমার ও হিজাব ডজন লট">খিমার ও হিজাব ডজন লট</option>
                  <option value="প্রিমিয়াম সুন্নতি পাঞ্জাবি">প্রিমিয়াম সুন্নতি পাঞ্জাবি</option>
                  <option value="কাস্টম সোর্সিং ও বাল্ক অর্ডার">কাস্টম সোর্সিং ও বাল্ক অর্ডার</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                পছন্দের প্রোডাক্ট কোড / পরিমাণ / বিবরণ
              </label>
              <textarea
                rows={3}
                value={customNotes}
                onChange={e => setCustomNotes(e.target.value)}
                placeholder="প্রোডাক্ট কোড (যেমন: AB-201, JB-301) অথবা আপনার কাঙ্ক্ষিত কোয়ান্টিটি উল্লেখ করুন..."
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#FF5000] outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#FF5000] to-[#FF6A00] hover:from-[#E62E04] hover:to-[#FF5000] active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপে পাঠান</span>
            </button>

            {isSent && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>হোয়াটসঅ্যাপ চ্যাট চালু হয়েছে! খুব শীঘ্রই রেট পাঠানো হবে।</span>
              </div>
            )}
          </form>
        </div>

        {/* Right Column: Physical Showroom Location & Map Placeholder (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
              {st.contactShowroomTitle || "ওয়্যারহাউজ ও শো-রুম লোকেশন"}
            </h3>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF5000] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">ঠিকানা:</strong>
                  <span>{settings.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Store className="w-4 h-4 text-[#FF5000] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">মার্কেট লোকেশন:</strong>
                  <span>{settings.marketLocation}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FF5000] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">খোলা থাকার সময়:</strong>
                  <span>{settings.openingHours}</span>
                </div>
              </div>
            </div>

            {/* Visual Map Placeholder Card */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 aspect-[16/9] bg-orange-50/40 flex flex-col items-center justify-center text-center p-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-[#FF5000] flex items-center justify-center mb-2 animate-bounce">
                <Navigation className="w-5 h-5" />
              </div>
              <span className="font-bold text-xs text-slate-800">
                {settings.businessName} শো-রুম
              </span>
              <span className="text-[11px] text-slate-500 mt-0.5 max-w-xs">
                {settings.marketLocation}
              </span>
              <span className="mt-2 text-[10px] text-[#FF5000] font-bold bg-white px-2.5 py-0.5 rounded-full border border-orange-200">
                কাপড় ব্যবসায়ীদের জন্য শো-রুম উন্মুক্ত
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <p className="text-[11px] text-slate-400">
              * পরামর্শ: শো-রুমে নির্দিষ্ট কোনো লট বা স্যাম্পল দেখতে আসার আগে অনুগ্রহ করে হোয়াটসঅ্যাপে বা ফোনে নিশ্চিত হয়ে আসুন।
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

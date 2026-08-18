import React, { useState } from 'react';
import { Camera, X, Upload, Sparkles, ArrowRight, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';

interface ImageSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImageSearchModal: React.FC<ImageSearchModalProps> = ({ isOpen, onClose }) => {
  const { products, navigateTo } = useCatalog();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchedProducts, setMatchedProducts] = useState<typeof products>([]);

  if (!isOpen) return null;

  const sampleSearchImages = [
    {
      title: "অর্গানজা থ্রি-পিস",
      category: "থ্রি-পিস",
      code: "TP-2041",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "ঈদ স্পেশাল পাঞ্জাবি",
      category: "পাঞ্জাবি",
      code: "PJ-3012",
      image: "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "ফ্লোরাল কুর্তি ও ড্রেস",
      category: "লেডিস ড্রেস",
      code: "WD-1025",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "দুবাই কোরিয়ান আবায়া",
      category: "বোরকা ও আবায়া",
      code: "AB-7014",
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "অক্সফোর্ড ক্যাজুয়াল শার্ট",
      category: "মেনস শার্ট",
      code: "MS-5020",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const handleSimulateSearch = (imageUrl: string, categoryName: string, preferredCode?: string) => {
    setSelectedImage(imageUrl);
    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      // Find matching items
      const matches = products.filter(p => 
        p.published && (
          (preferredCode && p.productCode === preferredCode) ||
          p.category.toLowerCase().includes(categoryName.toLowerCase()) ||
          p.categorySlug.toLowerCase().includes(categoryName.toLowerCase())
        )
      );
      setMatchedProducts(matches.length > 0 ? matches : products.slice(0, 4));
    }, 600);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const url = reader.result as string;
        handleSimulateSearch(url, "থ্রি-পিস");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGoToProduct = (code: string) => {
    onClose();
    navigateTo({ type: 'product-details', code });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in-50">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-orange-100">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#FF5000] to-[#FF6A00] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-1.5">
                <span>ছবি দিয়ে পোশাক ও লট সার্চ</span>
                <span className="text-[10px] bg-white text-[#FF5000] font-black px-1.5 py-0.5 rounded">AI</span>
              </h3>
              <p className="text-xs text-orange-100">
                ১৬৮৮, তাওবাও বা আপনার পছন্দের কাপড়ের ছবি আপলোড করে পাইকারি স্টক খুঁজুন
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          
          {/* Upload Area */}
          <div className="border-2 border-dashed border-orange-200 hover:border-[#FF5000] bg-orange-50/40 rounded-2xl p-6 text-center transition-all cursor-pointer relative group">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
            <div className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#FF5000]/10 group-hover:bg-[#FF5000]/20 flex items-center justify-center text-[#FF5000] mb-2 transition-transform group-hover:scale-110">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-800">
                ছবি ড্রপ করুন অথবা ক্লিক করে আপলোড করুন
              </p>
              <p className="text-xs text-slate-500 mt-1">
                JPG, PNG, WEBP ফরম্যাট (১৬৮৮, তাওবাও বা শো-রুমের কাপড়ের ছবি)
              </p>
            </div>
          </div>

          {/* Preset Sample Images */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5000]" />
                অথবা ডেমো ছবি দিয়ে ট্রাই করুন
              </span>
              <span className="text-[11px] text-slate-400">ক্লিক করে সার্চ করুন</span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {sampleSearchImages.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSimulateSearch(sample.image, sample.category, sample.code)}
                  className={`group relative rounded-xl overflow-hidden border-2 transition-all p-0.5 ${
                    selectedImage === sample.image ? 'border-[#FF5000] ring-2 ring-orange-200' : 'border-slate-200 hover:border-orange-300'
                  }`}
                >
                  <img
                    src={sample.image}
                    alt={sample.title}
                    className="w-full aspect-square object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <div className="p-1 text-[10px] font-semibold text-slate-700 truncate text-center">
                    {sample.category}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Analysis State */}
          {isAnalyzing && (
            <div className="flex items-center justify-center gap-3 py-6 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-5 h-5 border-2 border-[#FF5000] border-t-transparent rounded-full animate-spin" />
              <span className="text-xs font-semibold text-slate-700">
                ১৬৮৮ পাইকারি ক্যাটালগ ও কাপড়ের ডিজাইন স্ক্যান করা হচ্ছে...
              </span>
            </div>
          )}

          {/* Results Area */}
          {!isAnalyzing && matchedProducts.length > 0 && selectedImage && (
            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {matchedProducts.length}টি মিল পাওয়া পাইকারি লট
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                {matchedProducts.slice(0, 4).map(prod => (
                  <div
                    key={prod.id}
                    onClick={() => handleGoToProduct(prod.productCode)}
                    className="flex gap-2.5 p-2 rounded-xl border border-slate-200 hover:border-orange-400 bg-white hover:shadow-md cursor-pointer transition-all group"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-16 h-20 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <div className="flex items-center gap-1 mb-1">
                          <span className="text-[10px] font-bold bg-orange-100 text-[#FF5000] px-1.5 py-0.5 rounded">
                            {prod.productCode}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium truncate">
                            {prod.category}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-[#FF5000] transition-colors">
                          {prod.name}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[11px] font-semibold text-[#FF5000]">
                          MOQ: {prod.minimumOrderQuantity}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF5000] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            স্মার্ট ইমেজ ম্যাচিং সিস্টেম
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>

      </div>
    </div>
  );
};

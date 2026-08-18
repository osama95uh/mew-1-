import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Upload,
  Trash2,
  Star,
  Sparkles,
  Check,
  Tag,
  ArrowLeft,
  ArrowRight,
  Plus,
  Loader2,
  AlertCircle,
  Image as ImageIcon
} from 'lucide-react';
import {
  Product,
  Category,
  AVAILABLE_SIZES,
  AVAILABLE_SIZE_TYPES,
  AVAILABLE_STOCK_TYPES,
  AVAILABLE_COLORS,
  CATEGORY_FABRICS,
  AVAILABLE_SLEEVES,
  SizeType,
  StockType,
  SleeveType,
} from '../../types';
import { useCatalog } from '../../context/CatalogContext';
import { processMultipleImageFiles } from '../../utils/imageUpload';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit?: Product | null;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  productToEdit,
}) => {
  const { categories, addProduct, updateProduct, isProductCodeUnique } = useCatalog();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [productCode, setProductCode] = useState('');
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');

  // Photos State
  const [images, setImages] = useState<string[]>([]);
  const [primaryImage, setPrimaryImage] = useState<string>('');
  const [isProcessingImages, setIsProcessingImages] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);

  // Sizes State
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [customSizeInput, setCustomSizeInput] = useState('');
  const [sizeType, setSizeType] = useState<SizeType>('পাকা');

  // Stock State
  const [stockType, setStockType] = useState<StockType>('Dozen');

  // Color State
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [customColorInput, setCustomColorInput] = useState('');

  // Fabric State
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [customFabricInput, setCustomFabricInput] = useState('');

  // Sleeve State
  const [sleeveType, setSleeveType] = useState<SleeveType>('ফুল হাতা');

  // Special
  const [isNoorOriginal, setIsNoorOriginal] = useState(false);

  // Additional options
  const [published, setPublished] = useState(true);
  const [newCollection, setNewCollection] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [minimumOrderQuantity, setMinimumOrderQuantity] = useState('১ ডজন');
  const [priceNote, setPriceNote] = useState('পাইকারি রেট জানতে হোয়াটসঅ্যাপ করুন');

  // Validation feedback
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset or Populate fields
  useEffect(() => {
    if (productToEdit) {
      setProductCode(productToEdit.productCode);
      setName(productToEdit.name);
      setCategoryName(productToEdit.category);
      setCategoryId(productToEdit.categoryId || '');
      setDescription(productToEdit.description || '');

      const prodImages = productToEdit.images && productToEdit.images.length > 0
        ? productToEdit.images
        : (productToEdit.primaryImage ? [productToEdit.primaryImage] : []);
      setImages(prodImages);
      setPrimaryImage(productToEdit.primaryImage || prodImages[0] || '');

      setSelectedSizes(productToEdit.sizes || []);
      setSizeType(productToEdit.sizeType || 'পাকা');
      setStockType(productToEdit.stockType || 'Dozen');
      setSelectedColors(productToEdit.colors || []);
      
      const fabrics = productToEdit.fabricType && productToEdit.fabricType.length > 0
        ? productToEdit.fabricType
        : (productToEdit.fabric ? [productToEdit.fabric] : []);
      setSelectedFabrics(fabrics);
      setCustomFabricInput(productToEdit.fabric && !fabrics.includes(productToEdit.fabric) ? productToEdit.fabric : '');

      setSleeveType(productToEdit.sleeveType || 'ফুল হাতা');
      setIsNoorOriginal(!!productToEdit.isNoorOriginal);
      setPublished(productToEdit.published !== false);
      setNewCollection(!!productToEdit.newCollection);
      setFeatured(!!productToEdit.featured);
      setMinimumOrderQuantity(productToEdit.minimumOrderQuantity ? `${productToEdit.minimumOrderQuantity}` : '১ ডজন');
      setPriceNote(productToEdit.priceNote || 'পাইকারি রেট জানতে হোয়াটসঅ্যাপ করুন');
    } else {
      // Default for new product
      const randomNum = Math.floor(100 + Math.random() * 900);
      setProductCode(`FK-${randomNum}`);
      setName('');
      const defaultCat = categories[0] || { id: 'cat-frock', name: 'ফ্রক' };
      setCategoryName(defaultCat.name);
      setCategoryId(defaultCat.id);
      setDescription('');
      setImages([]);
      setPrimaryImage('');
      setSelectedSizes(['28-32', '30-40']);
      setSizeType('পাকা');
      setStockType('Dozen');
      setSelectedColors(['গোলাপী', 'নীল']);
      setSelectedFabrics(['সুতি']);
      setCustomFabricInput('');
      setSleeveType('ফুল হাতা');
      setIsNoorOriginal(false);
      setPublished(true);
      setNewCollection(true);
      setFeatured(false);
      setMinimumOrderQuantity('১ ডজন');
      setPriceNote('পাইকারি রেট জানতে হোয়াটসঅ্যাপ করুন');
    }
    setErrorMessage('');
  }, [productToEdit, categories, isOpen]);

  if (!isOpen) return null;

  // Handle Image Upload from Device
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsProcessingImages(true);
      try {
        const processedUrls = await processMultipleImageFiles(e.target.files);
        if (processedUrls.length > 0) {
          setImages(prev => {
            const updated = [...prev, ...processedUrls];
            if (!primaryImage || !updated.includes(primaryImage)) {
              setPrimaryImage(updated[0]);
            }
            return updated;
          });
        }
      } catch (err) {
        console.error('Error processing images:', err);
        setErrorMessage('ছবি প্রসেস করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      } finally {
        setIsProcessingImages(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  // Drag and Drop support
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setIsProcessingImages(true);
      try {
        const processedUrls = await processMultipleImageFiles(e.dataTransfer.files);
        if (processedUrls.length > 0) {
          setImages(prev => {
            const updated = [...prev, ...processedUrls];
            if (!primaryImage || !updated.includes(primaryImage)) {
              setPrimaryImage(updated[0]);
            }
            return updated;
          });
        }
      } catch (err) {
        console.error('Error dropping files:', err);
      } finally {
        setIsProcessingImages(false);
      }
    }
  };

  const handleAddUrlImage = () => {
    if (urlInput.trim()) {
      setImages(prev => {
        const updated = [...prev, urlInput.trim()];
        if (!primaryImage) setPrimaryImage(urlInput.trim());
        return updated;
      });
      setUrlInput('');
      setShowUrlInput(false);
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages(prev => {
      const updated = prev.filter((_, idx) => idx !== indexToRemove);
      if (primaryImage === prev[indexToRemove]) {
        setPrimaryImage(updated[0] || '');
      }
      return updated;
    });
  };

  const handleSetPrimaryImage = (imgUrl: string) => {
    setPrimaryImage(imgUrl);
  };

  const handleMoveImage = (index: number, direction: 'left' | 'right') => {
    if (direction === 'left' && index > 0) {
      const newImages = [...images];
      const temp = newImages[index - 1];
      newImages[index - 1] = newImages[index];
      newImages[index] = temp;
      setImages(newImages);
    } else if (direction === 'right' && index < images.length - 1) {
      const newImages = [...images];
      const temp = newImages[index + 1];
      newImages[index + 1] = newImages[index];
      newImages[index] = temp;
      setImages(newImages);
    }
  };

  // Size toggles
  const handleToggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleAddCustomSize = () => {
    const clean = customSizeInput.trim();
    if (clean && !selectedSizes.includes(clean)) {
      setSelectedSizes(prev => [...prev, clean]);
      setCustomSizeInput('');
    }
  };

  // Color toggles
  const handleToggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const handleAddCustomColor = () => {
    const clean = customColorInput.trim();
    if (clean && !selectedColors.includes(clean)) {
      setSelectedColors(prev => [...prev, clean]);
      setCustomColorInput('');
    }
  };

  // Category & Fabric helpers
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const catName = e.target.value;
    setCategoryName(catName);
    const matched = categories.find(c => c.name === catName);
    if (matched) {
      setCategoryId(matched.id);
    }
    // Set default fabric if available for category
    if (CATEGORY_FABRICS[catName]) {
      setSelectedFabrics([CATEGORY_FABRICS[catName][0]]);
    } else {
      setSelectedFabrics([]);
    }
  };

  const handleToggleFabric = (fabric: string) => {
    setSelectedFabrics(prev =>
      prev.includes(fabric) ? prev.filter(f => f !== fabric) : [...prev, fabric]
    );
  };

  const availableFabricsForCategory = CATEGORY_FABRICS[categoryName] || [];

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validations
    const cleanCode = productCode.trim().toUpperCase();
    if (!cleanCode) {
      setErrorMessage('প্রোডাক্ট কোড দেওয়া আবশ্যক (যেমন: FK-101, WD-1025)');
      return;
    }

    if (!isProductCodeUnique(cleanCode, productToEdit?.id)) {
      setErrorMessage(`"${cleanCode}" কোডটি ইতোমধ্যে ব্যবহৃত হয়েছে। অন্য কোড দিন।`);
      return;
    }

    if (!name.trim()) {
      setErrorMessage('পোশাকের নাম দেওয়া আবশ্যক');
      return;
    }

    if (!categoryName) {
      setErrorMessage('ক্যাটাগরি নির্বাচন করা আবশ্যক');
      return;
    }

    if (images.length === 0) {
      setErrorMessage('কমপক্ষে ১টি পোশাকের ছবি আপলোড করা আবশ্যক');
      return;
    }

    setIsSubmitting(true);

    try {
      const matchedCat = categories.find(c => c.name === categoryName) || categories[0];
      const finalPrimary = primaryImage || images[0];

      // Combine fabrics
      let finalFabricText = selectedFabrics.join(', ');
      if (customFabricInput.trim()) {
        finalFabricText = finalFabricText ? `${finalFabricText}, ${customFabricInput.trim()}` : customFabricInput.trim();
      }

      const payload = {
        productCode: cleanCode,
        name: name.trim(),
        categoryId: matchedCat?.id || categoryId,
        category: matchedCat?.name || categoryName,
        categorySlug: matchedCat?.slug || categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        images,
        primaryImage: finalPrimary,
        sizes: selectedSizes,
        sizeType,
        stockType,
        colors: selectedColors,
        fabricType: selectedFabrics,
        fabric: finalFabricText,
        sleeveType,
        isNoorOriginal,
        description: description.trim(),
        minimumOrderQuantity,
        priceNote,
        published,
        newCollection,
        featured,
      };

      if (productToEdit) {
        const result = await updateProduct(productToEdit.id, payload);
        if (!result.success) {
          setErrorMessage(result.error || 'আপডেট করতে সমস্যা হয়েছে');
          setIsSubmitting(false);
          return;
        }
      } else {
        const result = await addProduct(payload);
        if (!result.success) {
          setErrorMessage(result.error || 'সংরক্ষণ করতে সমস্যা হয়েছে');
          setIsSubmitting(false);
          return;
        }
      }

      setIsSubmitting(false);
      onClose();
    } catch (err: any) {
      console.error('Error submitting product:', err);
      setErrorMessage(err.message || 'পোশাক সংরক্ষণ করতে সমস্যা হয়েছে');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto border border-slate-200">
        
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#FF5000] flex items-center justify-center font-bold">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-base sm:text-lg font-bold text-slate-900">
                {productToEdit ? `পোশাক এডিট করুন: ${productToEdit.productCode}` : 'নতুন পোশাক যোগ করুন (Add Product)'}
              </h2>
              <p className="text-xs text-slate-500">
                সঠিক সাইজ, সাইজ টাইপ, স্টক, কালার ও ফেব্রিক তথ্য পূরণ করুন
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* ==================================================== */}
          {/* SECTION 1: PRODUCT INFORMATION */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
              <span>১. প্রাথমিক তথ্য (Product Information)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  প্রোডাক্ট কোড * (Unique Code)
                </label>
                <input
                  type="text"
                  required
                  value={productCode}
                  onChange={e => setProductCode(e.target.value.toUpperCase())}
                  placeholder="যেমন: FK-101, WD-1025"
                  className="w-full px-3.5 py-2 text-xs font-bold uppercase bg-white border border-slate-300 rounded-xl focus:border-[#FF5000] focus:ring-2 focus:ring-[#FF5000]/20 outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">ক্যাটালগের জন্য অনন্য কোড</span>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  পোশাকের নাম / শিরোনাম * (Product Name)
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="যেমন: প্রিমিয়াম সুতি ডিজাইনার ফ্যান্সি ফ্রক লট"
                  className="w-full px-3.5 py-2 text-xs font-semibold bg-white border border-slate-300 rounded-xl focus:border-[#FF5000] focus:ring-2 focus:ring-[#FF5000]/20 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ক্যাটাগরি * (Category)
                </label>
                <select
                  value={categoryName}
                  onChange={handleCategoryChange}
                  className="w-full px-3.5 py-2 text-xs font-bold bg-white border border-slate-300 rounded-xl focus:border-[#FF5000] outline-none"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  সর্বনিম্ন অর্ডার পরিমাণ (MOQ)
                </label>
                <input
                  type="text"
                  value={minimumOrderQuantity}
                  onChange={e => setMinimumOrderQuantity(e.target.value)}
                  placeholder="যেমন: ১ ডজন / ৬ পিস"
                  className="w-full px-3.5 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:border-[#FF5000] outline-none font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                বিবরণ ও শোরুম স্পেসিফিকেশন (Description)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="পোশাকের ফেব্রিক কোয়ালিটি, সেলাই ও বান্ডিল প্যাক বিবরণ..."
                className="w-full px-3.5 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:border-[#FF5000] outline-none resize-none"
              />
            </div>
          </div>

          {/* ==================================================== */}
          {/* SECTION 2: PRODUCT PHOTOS (UPLOAD, PREVIEW, PRIMARY) */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
                <span>২. পোশাকের ছবি আপলোড (Product Photos) *</span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                {images.length}টি ছবি যুক্ত
              </span>
            </div>

            {/* Drag and Drop / File Input Box */}
            <div
              onDragOver={e => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 hover:border-[#FF5000] bg-white rounded-2xl p-5 text-center cursor-pointer transition-colors group"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF5000] group-hover:bg-[#FF5000] group-hover:text-white transition-all flex items-center justify-center shadow-xs">
                  {isProcessingImages ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <Upload className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    কম্পিউটার বা মোবাইল থেকে ১টি বা একাধিক ছবি নির্বাচন করুন
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    ফাইল ড্র্যাগ করে ছাড়ুন অথবা ক্লিক করুন (JPEG, PNG, WebP)
                  </p>
                </div>
              </div>
            </div>

            {/* Optional URL Add button */}
            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => setShowUrlInput(!showUrlInput)}
                className="text-[#FF5000] hover:underline font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>ছবির ওয়েব লিংক (URL) দিয়েও যোগ করতে চান?</span>
              </button>
            </div>

            {showUrlInput && (
              <div className="flex gap-2 p-2 bg-white rounded-xl border border-slate-200">
                <input
                  type="url"
                  value={urlInput}
                  onChange={e => setUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-[#FF5000]"
                />
                <button
                  type="button"
                  onClick={handleAddUrlImage}
                  className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800"
                >
                  যোগ করুন
                </button>
              </div>
            )}

            {/* Image Preview Grid */}
            {images.length > 0 && (
              <div className="space-y-2 pt-2">
                <p className="text-[11px] font-bold text-slate-600">
                  আপলোডকৃত ছবিসমূহ (স্টার বাটনে ক্লিক করে মূল ছবি নির্বাচন ও তীর দিয়ে ক্রম পরিবর্তন করুন):
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {images.map((img, idx) => {
                    const isPrimary = (primaryImage === img) || (idx === 0 && !primaryImage);
                    return (
                      <div
                        key={idx}
                        className={`relative aspect-[4/5] rounded-xl overflow-hidden border-2 group bg-slate-100 shadow-xs transition-all ${
                          isPrimary ? 'border-[#FF5000] ring-2 ring-orange-500/20' : 'border-slate-200'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Product preview ${idx + 1}`}
                          className="w-full h-full object-cover object-top"
                        />

                        {/* Top Left: Primary Badge or Select Button */}
                        <div className="absolute top-1.5 left-1.5 z-10">
                          {isPrimary ? (
                            <span className="inline-flex items-center gap-1 bg-[#FF5000] text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                              <Star className="w-2.5 h-2.5 fill-current" />
                              মূল ছবি
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSetPrimaryImage(img)}
                              className="p-1 bg-black/60 hover:bg-[#FF5000] text-white rounded opacity-80 hover:opacity-100 transition-colors shadow-xs"
                              title="মূল ছবি বানান"
                            >
                              <Star className="w-3 h-3" />
                            </button>
                          )}
                        </div>

                        {/* Top Right: Delete Button */}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1.5 right-1.5 p-1 bg-rose-600/90 hover:bg-rose-700 text-white rounded transition-opacity shadow-xs z-10"
                          title="ছবি সরান"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>

                        {/* Bottom: Reorder Buttons */}
                        <div className="absolute bottom-1 inset-x-1 flex items-center justify-between bg-black/50 backdrop-blur-xs rounded px-1 py-0.5 z-10 opacity-90 group-hover:opacity-100">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveImage(idx, 'left')}
                            className="p-0.5 text-white disabled:opacity-30 hover:text-yellow-300"
                            title="বামে সরান"
                          >
                            <ArrowLeft className="w-3 h-3" />
                          </button>
                          <span className="text-[9px] text-white font-bold">{idx + 1}</span>
                          <button
                            type="button"
                            disabled={idx === images.length - 1}
                            onClick={() => handleMoveImage(idx, 'right')}
                            className="p-0.5 text-white disabled:opacity-30 hover:text-yellow-300"
                            title="ডানে সরান"
                          >
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ==================================================== */}
          {/* SECTION 3: SIZES & SIZE TYPE */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
              <span>৩. সাইজ ও সাইজ টাইপ (Size System)</span>
            </div>

            {/* Available Sizes Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                উপলব্ধ সাইজসমূহ (একাধিক নির্বাচনযোগ্য):
              </label>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_SIZES.map(sz => {
                  const isSelected = selectedSizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleToggleSize(sz)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        isSelected
                          ? 'bg-[#FF5000] text-white border-[#FF5000] shadow-xs scale-105'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 inline mr-1" />}
                      {sz}
                    </button>
                  );
                })}
              </div>

              {/* Flexible Custom Size addition (e.g. 34-38 or custom split) */}
              <div className="mt-3 flex items-center gap-2 max-w-sm">
                <input
                  type="text"
                  value={customSizeInput}
                  onChange={e => setCustomSizeInput(e.target.value)}
                  placeholder="অন্য সাইজ থাকলে লিখুন (যেমন: 34-38)"
                  className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-xl outline-none focus:border-[#FF5000]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomSize}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl"
                >
                  যোগ
                </button>
              </div>
            </div>

            {/* Size Type (কাঁচা / পাকা) */}
            <div className="pt-2 border-t border-slate-200">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                সাইজ টাইপ (Size Type):
              </label>
              <div className="flex items-center gap-4">
                {AVAILABLE_SIZE_TYPES.map(st => (
                  <label key={st} className="flex items-center gap-2 cursor-pointer select-none bg-white px-3.5 py-1.5 rounded-xl border border-slate-300 hover:border-[#FF5000]">
                    <input
                      type="radio"
                      name="sizeType"
                      value={st}
                      checked={sizeType === st}
                      onChange={() => setSizeType(st)}
                      className="w-4 h-4 text-[#FF5000] focus:ring-[#FF5000]"
                    />
                    <span className="text-xs font-bold text-slate-800">{st}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* ==================================================== */}
          {/* SECTION 4: STOCK TYPE */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
              <span>৪. স্টক ইউনিট (Stock Type)</span>
            </div>

            <div className="flex items-center gap-4">
              {AVAILABLE_STOCK_TYPES.map(stock => (
                <label key={stock} className="flex items-center gap-2 cursor-pointer select-none bg-white px-4 py-2 rounded-xl border border-slate-300 hover:border-[#FF5000]">
                  <input
                    type="radio"
                    name="stockType"
                    value={stock}
                    checked={stockType === stock}
                    onChange={() => setStockType(stock)}
                    className="w-4 h-4 text-[#FF5000] focus:ring-[#FF5000]"
                  />
                  <span className="text-xs font-bold text-slate-900">{stock}</span>
                </label>
              ))}
            </div>
            <p className="text-[11px] text-slate-400">
              * পণ্যটি দোকানে ডজন (Dozen) নাকি পিস (Piece) হিসেবে সরবরাহ করা হবে তা নির্বাচন করুন।
            </p>
          </div>

          {/* ==================================================== */}
          {/* SECTION 5: COLORS */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
              <span>৫. কালার ভ্যারিয়েন্ট (Available Colors)</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {AVAILABLE_COLORS.map(col => {
                const isSelected = selectedColors.includes(col);
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => handleToggleColor(col)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs scale-105'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 inline mr-1 text-emerald-400" />}
                    {col}
                  </button>
                );
              })}
            </div>

            {/* Custom Color Input */}
            <div className="flex items-center gap-2 max-w-sm pt-1">
              <input
                type="text"
                value={customColorInput}
                onChange={e => setCustomColorInput(e.target.value)}
                placeholder="অন্য কালার থাকলে লিখুন..."
                className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-xl outline-none focus:border-[#FF5000]"
              />
              <button
                type="button"
                onClick={handleAddCustomColor}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl"
              >
                কালার যোগ
              </button>
            </div>
          </div>

          {/* ==================================================== */}
          {/* SECTION 6: FABRIC / কাপড়ের ধরন (CONDITIONAL) */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
                <span>৬. কাপড়ের ধরন (Fabric Type)</span>
              </div>
              <span className="text-[11px] text-[#FF5000] font-bold">
                ক্যাটাগরি: {categoryName}
              </span>
            </div>

            {/* Dynamic Options based on Category */}
            {availableFabricsForCategory.length > 0 ? (
              <div className="space-y-2">
                <p className="text-[11px] text-slate-600 font-bold">
                  "{categoryName}" ক্যাটাগরির প্রযোজ্য ফেব্রিক অপশন:
                </p>
                <div className="flex flex-wrap gap-2">
                  {availableFabricsForCategory.map(fab => {
                    const isSelected = selectedFabrics.includes(fab);
                    return (
                      <button
                        key={fab}
                        type="button"
                        onClick={() => handleToggleFabric(fab)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                          isSelected
                            ? 'bg-amber-600 text-white border-amber-600 shadow-xs scale-105'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 inline mr-1" />}
                        {fab}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Custom/Additional Fabric Description Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {categoryName === 'অন্যান্য' ? 'ফেব্রিক / কাপড়ের নাম লিখুন *' : 'অতিরিক্ত ফেব্রিক তথ্য (যদি থাকে):'}
              </label>
              <input
                type="text"
                value={customFabricInput}
                onChange={e => setCustomFabricInput(e.target.value)}
                placeholder="যেমন: ১০০% পিওর কম্বড কটন / সফট জর্জেট"
                className="w-full px-3.5 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:border-[#FF5000] outline-none font-medium"
              />
            </div>
          </div>

          {/* ==================================================== */}
          {/* SECTION 7: SLEEVE / হাতার ধরন */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
              <span>৭. হাতার ধরন (হাতা)</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {AVAILABLE_SLEEVES.map(slv => (
                <label key={slv} className="flex items-center gap-2 cursor-pointer select-none bg-white px-4 py-2 rounded-xl border border-slate-300 hover:border-[#FF5000]">
                  <input
                    type="radio"
                    name="sleeveType"
                    value={slv}
                    checked={sleeveType === slv}
                    onChange={() => setSleeveType(slv)}
                    className="w-4 h-4 text-[#FF5000] focus:ring-[#FF5000]"
                  />
                  <span className="text-xs font-bold text-slate-800">{slv}</span>
                </label>
              ))}
            </div>
          </div>

          {/* ==================================================== */}
          {/* SECTION 8: SPECIAL (NOOR ORIGINALS) & PUBLISH */}
          {/* ==================================================== */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5000]" />
              <span>৮. বিশেষ বৈশিষ্ট্য ও স্ট্যাটাস (Special & Publish)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Noor Originals Checkbox */}
              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isNoorOriginal}
                  onChange={e => setIsNoorOriginal(e.target.checked)}
                  className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                />
                <div>
                  <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    Noor Originals (নূর অরিজিনালস)
                  </span>
                  <span className="text-[10px] text-amber-700 block">
                    প্রোডাক্ট কার্ড ও ডিটেইলস পেজে "Noor Originals" ব্যাজ প্রদর্শিত হবে
                  </span>
                </div>
              </label>

              {/* Published Toggle */}
              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={e => setPublished(e.target.checked)}
                  className="w-4 h-4 text-[#FF5000] rounded focus:ring-[#FF5000]"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900">
                    ক্যাটালগে সরাসরি লাইভ (Published)
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    আনচেক করলে পণ্যটি ড্রাফট হিসেবে থাকবে
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Modal Bottom Actions */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isProcessingImages}
              className="px-7 py-2.5 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>সংরক্ষণ হচ্ছে...</span>
                </>
              ) : (
                <span>{productToEdit ? 'পরিবর্তন সংরক্ষণ করুন' : 'পোশাক প্রকাশ করুন (Publish Product)'}</span>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

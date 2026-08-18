/**
 * Utility to generate direct WhatsApp links with prefilled messages
 */

export function createWhatsAppLink(
  whatsappRaw: string,
  message: string
): string {
  let cleanNumber = (whatsappRaw || '').replace(/[^0-9]/g, '');

  // Format Bangladesh mobile numbers (e.g. 01863333277 -> 8801863333277)
  if (cleanNumber.startsWith('0') && cleanNumber.length === 11) {
    cleanNumber = '88' + cleanNumber;
  } else if (cleanNumber.length === 10 && cleanNumber.startsWith('1')) {
    cleanNumber = '880' + cleanNumber;
  } else if (!cleanNumber) {
    cleanNumber = '8801863333277';
  }

  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

export function createProductInquiryMessage(
  productCode: string,
  productName: string,
  businessName: string
): string {
  return `আসসালামু আলাইকুম ${businessName},\n\nআমি একজন কাপড়ের দোকানদার/বুটিক ওনার। আমি আপনার এই পোশাকটির পাইকারি দর ও লট স্টক জানতে আগ্রহী:\n📦 প্রোডাক্ট কোড: ${productCode}\n👗 প্রোডাক্টের নাম: ${productName}\n\nদয়া করে এটার পাইকারি রেট, সাইজ বান্ডেল ও ডেলিভারি ডিটেইলস শেয়ার করবেন।`;
}

export function createGeneralWholesaleInquiryMessage(businessName: string): string {
  return `আসসালামু আলাইকুম ${businessName},\n\nআমি কাপড়ের পাইকারি কালেকশন ও লেটেস্ট ১৬৮৮/ফ্যাক্টরি প্রাইস লিস্ট দেখতে চাচ্ছি। নতুন আসা লটগুলোর ক্যাটালগ পাঠাবেন প্লিজ।`;
}

export function createSourcingInquiryMessage(
  businessName: string,
  details: { urlOrNote: string; targetQuantity?: string }
): string {
  return `আসসালামু আলাইকুম ${businessName},\n\nআমি সরাসরি চায়না/১৬৮৮ থেকে নিচের প্রোডাক্টটি সোর্সিং করতে চাই:\n🔗 প্রোডাক্ট লিংক/তথ্য: ${details.urlOrNote}\n📦 পরিমাণ: ${details.targetQuantity || 'পাইকারি লট'}\n\nএটার ঢাকায় ল্যান্ডেড কস্ট (BDT) কত পড়বে জানাবেন।`;
}

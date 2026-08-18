import React from 'react';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '../../utils/whatsapp';
import { useCatalog } from '../../context/CatalogContext';

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'pill' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  id?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  className = '',
  variant = 'primary',
  size = 'md',
  label = 'Inquire on WhatsApp',
  id,
}) => {
  const { settings } = useCatalog();
  const defaultMsg = `Hello ${settings.businessName}, I would like to inquire about your wholesale clothing collection.`;
  const finalMsg = message || defaultMsg;
  const whatsappUrl = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, finalMsg);

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base font-semibold gap-2.5',
  };

  const variantClasses = {
    primary: 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-sm shadow-emerald-900/10 font-medium rounded-xl',
    secondary: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-medium rounded-xl',
    pill: 'bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium shadow-md shadow-emerald-600/20',
    icon: 'p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 flex items-center justify-center',
  };

  if (variant === 'icon') {
    return (
      <a
        id={id || 'btn-whatsapp-icon'}
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        className={`inline-flex transition-transform hover:scale-105 active:scale-95 ${variantClasses.icon} ${className}`}
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </a>
    );
  }

  return (
    <a
      id={id || 'btn-whatsapp-action'}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center transition-all duration-150 active:scale-[0.98] ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      <MessageCircle className="w-5 h-5 shrink-0 fill-current" />
      <span>{label}</span>
    </a>
  );
};

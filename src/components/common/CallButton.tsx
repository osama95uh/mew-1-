import React from 'react';
import { PhoneCall } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';

interface CallButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  id?: string;
}

export const CallButton: React.FC<CallButtonProps> = ({
  className = '',
  variant = 'secondary',
  size = 'md',
  label,
  id,
}) => {
  const { settings } = useCatalog();
  const phoneHref = `tel:${settings.phoneRaw || settings.phone.replace(/[^0-9+]/g, '')}`;
  const displayLabel = label || `Call ${settings.phone}`;

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base font-semibold gap-2.5',
  };

  const variantClasses = {
    primary: 'bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white shadow-sm font-medium rounded-xl',
    secondary: 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-sm font-medium rounded-xl',
    outline: 'bg-transparent hover:bg-slate-100/80 text-slate-700 border border-slate-300 font-medium rounded-xl',
    icon: 'p-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center',
  };

  if (variant === 'icon') {
    return (
      <a
        id={id || 'btn-call-icon'}
        href={phoneHref}
        title="Direct Phone Call"
        aria-label="Direct Phone Call"
        className={`inline-flex transition-transform hover:scale-105 active:scale-95 ${variantClasses.icon} ${className}`}
      >
        <PhoneCall className="w-5 h-5" />
      </a>
    );
  }

  return (
    <a
      id={id || 'btn-call-action'}
      href={phoneHref}
      className={`inline-flex items-center justify-center transition-all duration-150 active:scale-[0.98] ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      <PhoneCall className="w-4 h-4 shrink-0" />
      <span>{displayLabel}</span>
    </a>
  );
};

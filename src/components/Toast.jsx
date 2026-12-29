import React from 'react';
import { CheckCircleIcon, AlertCircleIcon, InfoIcon, CloseIcon } from './icons';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircleIcon size={16} className="text-emerald-700 dark:text-emerald-400 shrink-0" />;
      case 'error':
        return <AlertCircleIcon size={16} className="text-red-700 dark:text-red-400 shrink-0" />;
      default:
        return <InfoIcon size={16} className="text-[#b45309] shrink-0" />;
    }
  };

  return (
    <div role={toast.type === 'error' ? 'alert' : 'status'} className="shop-toast fixed bottom-5 right-5 z-50 max-w-sm">
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded bg-[#faf8f5] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] text-xs font-medium text-[#1c1917] dark:text-[#f4f2ed]">
        {getIcon()}
        <span className="flex-1 leading-normal">{toast.message}</span>
        <button
          onClick={onClose}
          className="text-stone-400 hover:text-stone-800 dark:hover:text-white p-0.5"
          aria-label="Dismiss notification"
        >
          <CloseIcon size={14} />
        </button>
      </div>
    </div>
  );
}

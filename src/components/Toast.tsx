import React, { useEffect } from 'react';
import { X, CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react';

export type ToastType = 'success' | 'warning' | 'error';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = {
    success: {
      bg: 'bg-emerald-50 border-emerald-200',
      text: 'text-emerald-800',
      icon: <CheckCircle className="h-5 w-5 text-emerald-500" />,
    },
    warning: {
      bg: 'bg-amber-50 border-amber-200',
      text: 'text-amber-800',
      icon: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    },
    error: {
      bg: 'bg-rose-50 border-rose-200',
      text: 'text-rose-800',
      icon: <AlertCircle className="h-5 w-5 text-rose-500" />,
    },
  }[type];

  return (
    <div className={`fixed bottom-5 right-5 z-[100] max-w-sm flex items-center gap-3 p-4 rounded-md border shadow-lg luxury-shadow transition-all duration-300 animate-slide-in ${styles.bg}`}>
      <div className="flex-shrink-0">{styles.icon}</div>
      <div className={`flex-1 text-sm font-medium whitespace-pre-line ${styles.text}`}>
        {message}
      </div>
      <button 
        onClick={onClose}
        className="flex-shrink-0 ml-4 hover:opacity-75 transition-opacity"
        aria-label="Close notification"
      >
        <X className="h-4 w-4 text-gray-500" />
      </button>
    </div>
  );
};

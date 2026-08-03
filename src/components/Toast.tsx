import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  const { config } = useTheme();

  if (!message) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl animate-fade-in text-xs sm:text-sm font-medium border"
      style={{
        borderColor: config.primaryHex,
        boxShadow: `0 10px 30px -5px ${config.primaryHex}35`,
      }}
    >
      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: config.primaryHex }} />
      <span>{message}</span>
    </div>
  );
};

"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, isVisible, onClose }: ToastProps) {
  const [isShowing, setIsShowing] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsShowing(true);
      const timer = setTimeout(() => {
        setIsShowing(false);
        setTimeout(onClose, 300); // Wait for fade out animation
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isShowing && !isVisible) return null;

  return (
    <div 
      className={`fixed top-24 right-4 md:right-8 z-50 flex items-center gap-3 bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.12)] px-6 py-4 rounded-xl transition-all duration-300 transform ${
        isShowing ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="w-8 h-8 rounded-full bg-[#fdf4ff] flex items-center justify-center shrink-0">
        <Check className="w-4 h-4 text-primary" />
      </div>
      <div>
        <h4 className="font-serif text-lg text-gray-900 leading-none mb-1">Success</h4>
        <p className="text-gray-500 text-sm">{message}</p>
      </div>
      <button 
        onClick={() => { setIsShowing(false); setTimeout(onClose, 300); }}
        className="ml-4 text-gray-400 hover:text-gray-600 transition"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

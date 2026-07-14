"use client";

import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

export default function PasswordInput({ value, onChange, placeholder, focusColor = "#58CC02" }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-11 pr-11 py-3.5 rounded-xl border-2 border-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white text-sm font-semibold outline-none transition-colors"
        style={{ borderColor: undefined }}
        onFocus={(e) => (e.target.style.borderColor = focusColor)}
        onBlur={(e) => (e.target.style.borderColor = "")}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        tabIndex={-1}
        aria-label={visible ? "Parolni yashirish" : "Parolni ko'rsatish"}
      >
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}

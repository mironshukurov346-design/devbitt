"use client";

import { motion } from "framer-motion";

export default function Toggle({ checked, onChange, activeColor = "#58CC02" }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="w-12 h-7 rounded-full flex items-center px-0.5 transition-colors shrink-0"
      style={{ backgroundColor: checked ? activeColor : "#D1D5DB" }}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-white shadow-md"
        style={{ marginLeft: checked ? "auto" : 0 }}
      />
    </button>
  );
}

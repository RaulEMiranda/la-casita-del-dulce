// src/components/faq/FAQSearch.tsx

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Search, X } from "lucide-react";

interface FAQSearchProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const FAQSearch = ({
  onSearch,
  placeholder = "Buscar pregunta...",
}: FAQSearchProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const quickTags = ["pedidos", "delivery", "pagos", "alergias"];

  return (
    <motion.div
      className="max-w-2xl mx-auto mb-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
    >
      <motion.div
        className={`
          relative bg-white rounded-2xl shadow-lg
          transition-all duration-300
          ${isFocused ? "shadow-xl ring-2 ring-primary" : ""}
        `}
        animate={{
          scale: isFocused ? 1.02 : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Search Icon */}
        <motion.div
          className="absolute left-5 top-1/2 -translate-y-1/2"
          animate={{
            scale: isFocused ? 1.1 : 1,
            rotate: isFocused ? 360 : 0,
          }}
          transition={{ duration: 0.5 }}
        >
          <Search className="w-6 h-6 text-primary" />
        </motion.div>

        {/* Input */}
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full pl-16 pr-14 py-5 text-base sm:text-lg rounded-2xl
                     focus:outline-none
                     placeholder:text-neutral-light transition-all duration-300"
        />

        {/* Clear Button */}
        <AnimatePresence>
          {query && (
            <motion.button
              onClick={() => {
                setQuery("");
                onSearch("");
              }}
              className="absolute right-5 top-1/2 -translate-y-1/2 
                         w-8 h-8 rounded-full bg-neutral-light/20 
                         hover:bg-neutral-light/40 transition-colors duration-200
                         flex items-center justify-center text-neutral"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Quick suggestions */}
      <motion.div
        className="flex flex-wrap gap-2 mt-4 justify-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {quickTags.map((tag, index) => (
          <motion.button
            key={tag}
            onClick={() => {
              setQuery(tag);
              onSearch(tag);
            }}
            className="px-4 py-2 rounded-full text-sm font-medium bg-primary-light/20 text-primary-dark hover:bg-primary-light/40 transition-all duration-200"
            variants={scaleIn}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            #{tag}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
};

// src/components/faq/FAQAccordion.tsx

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQAccordionProps {
  question: string;
  answer: string;
  icon: React.ReactNode;
  color: string;
  delay?: number;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const FAQAccordion = ({
  question,
  answer,
  icon,
  color,
  delay = 0,
}: FAQAccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const colorClasses = {
    primary: {
      bg: "bg-white hover:bg-primary-light/10",
      border: "border-primary-light",
      activeBorder: "border-primary",
      icon: "text-primary",
      iconBg: "bg-primary-light/30",
    },
    secondary: {
      bg: "bg-white hover:bg-secondary-light/10",
      border: "border-secondary-light",
      activeBorder: "border-secondary",
      icon: "text-secondary",
      iconBg: "bg-secondary-light/30",
    },
    accent: {
      bg: "bg-white hover:bg-accent-light/20",
      border: "border-accent-light",
      activeBorder: "border-accent-dark",
      icon: "text-accent-dark",
      iconBg: "bg-accent-light/50",
    },
    warning: {
      bg: "bg-white hover:bg-warning/5",
      border: "border-warning/20",
      activeBorder: "border-warning",
      icon: "text-warning",
      iconBg: "bg-warning/10",
    },
  };

  const colors =
    colorClasses[color as keyof typeof colorClasses] || colorClasses.primary;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
      transition={{ delay: delay / 1000 }}
    >
      <motion.div
        className={`
          ${colors.bg}
          border-2 ${isOpen ? colors.activeBorder : colors.border}
          rounded-xl
          transition-all duration-300
          ${isOpen ? "shadow-lg" : "shadow-md hover:shadow-lg"}
          overflow-hidden
        `}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
      >
        {/* Question Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left p-5 sm:p-6 flex items-start gap-4 hover:bg-opacity-50 transition-colors duration-200"
        >
          {/* Icon */}
          <motion.div
            className={`${colors.iconBg} w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0 ${colors.icon}`}
            animate={{
              scale: isOpen ? 1.1 : 1,
              rotate: isOpen ? 5 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.div>

          {/* Question Text */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-neutral-dark pr-8">
              {question}
            </h3>
          </div>

          {/* Toggle Icon */}
          <motion.div
            className={`${colors.icon} shrink-0`}
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </button>

        {/* Answer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <motion.div
                className="px-5 sm:px-6 pb-5 sm:pb-6"
                initial={{ y: -10 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="pl-16 sm:pl-18 pr-4">
                  <div className="border-l-4 border-primary-light pl-4 py-2">
                    <p className="text-neutral leading-relaxed">{answer}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

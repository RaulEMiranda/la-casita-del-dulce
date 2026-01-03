// src/components/faq/FAQCategory.tsx

import React from "react";
import { motion, type Variants } from "framer-motion";
import { FAQAccordion } from "./FAQAccordion";

interface Question {
  question: string;
  answer: string;
  icon: React.ReactNode;
}

interface FAQCategoryProps {
  data: {
    title: string;
    icon: React.ReactNode;
    color: string;
    questions: Question[];
  };
  index: number;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const revealBlur: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const FAQCategory = ({ data, index }: FAQCategoryProps) => {
  const colorClasses = {
    primary: {
      bg: "bg-primary-light/30",
      border: "border-primary",
      text: "text-primary-dark",
      icon: "bg-primary",
    },
    secondary: {
      bg: "bg-secondary-light/30",
      border: "border-secondary",
      text: "text-secondary-dark",
      icon: "bg-secondary",
    },
    accent: {
      bg: "bg-accent-light/50",
      border: "border-accent-dark",
      text: "text-neutral-dark",
      icon: "bg-accent-dark",
    },
    warning: {
      bg: "bg-warning/20",
      border: "border-warning",
      text: "text-warning",
      icon: "bg-warning",
    },
  };

  const colors =
    colorClasses[data.color as keyof typeof colorClasses] ||
    colorClasses.primary;

  const animations = [fadeInUp, fadeInLeft, fadeInRight, scaleIn, revealBlur];
  const selectedVariant = animations[index % animations.length];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={selectedVariant}
      transition={{ delay: index * 0.1 }}
    >
      {/* Category Header */}
      <motion.div
        className={`${colors.bg} rounded-2xl p-6 mb-6 border-2 ${colors.border}`}
        whileHover={{ scale: 1.01, y: -2 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            className={`${colors.icon} w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg p-3`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          >
            {data.icon}
          </motion.div>
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>
              {data.title}
            </h2>
            <p className="text-sm text-neutral mt-1">
              {data.questions.length} preguntas respondidas
            </p>
          </div>
        </div>
      </motion.div>

      {/* Questions */}
      <div className="space-y-4">
        {data.questions.map((question, qIndex) => (
          <FAQAccordion
            key={qIndex}
            question={question.question}
            answer={question.answer}
            icon={question.icon}
            color={data.color}
            delay={qIndex * 50}
          />
        ))}
      </div>
    </motion.div>
  );
};

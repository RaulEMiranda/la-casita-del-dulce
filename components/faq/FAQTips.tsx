// src/components/faq/FAQTips.tsx

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  FileText,
  Image,
  MessageSquare,
  Target,
  Lightbulb,
} from "lucide-react";

interface Tip {
  icon: React.ReactNode;
  title: string;
  description: string;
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

const tips: Tip[] = [
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Planifica con anticipación",
    description:
      "Para tortas personalizadas, haz tu pedido con 48-72 horas de anticipación para garantizar disponibilidad.",
  },
  {
    icon: <Image className="w-6 h-6" />,
    title: "Comparte referencias",
    description:
      "Envíanos fotos de referencia por WhatsApp para que entendamos mejor tu visión y la hagamos realidad.",
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Comunica tus necesidades",
    description:
      "Si tienes alergias o restricciones alimenticias, háznoslo saber desde el inicio del pedido.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Sé específico",
    description:
      "Indica claramente el tamaño, número de porciones, colores y tema de tu pedido para evitar confusiones.",
  },
];

export const FAQTips = () => {
  return (
    <motion.div
      className="bg-linear-to-br from-accent-light to-white rounded-3xl p-8 shadow-lg"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeInUp}
    >
      <motion.div className="text-center mb-8" variants={staggerContainer}>
        <motion.div
          className="flex justify-center mb-4"
          variants={scaleIn}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="bg-accent-dark/10 rounded-full p-4">
            <Lightbulb className="w-12 h-12 text-accent-dark" />
          </div>
        </motion.div>
        <motion.h3
          className="text-2xl sm:text-3xl font-bold text-neutral-dark mb-2"
          variants={fadeInUp}
        >
          Consejos para tu pedido perfecto
        </motion.h3>
        <motion.p className="text-neutral" variants={fadeInUp}>
          Sigue estos tips para una experiencia sin complicaciones
        </motion.p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        variants={staggerContainer}
      >
        {tips.map((tip, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-md"
            variants={fadeInUp}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-start gap-4">
              <motion.div
                className="bg-primary-light/30 w-12 h-12 rounded-xl flex items-center justify-center text-primary shrink-0"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                {tip.icon}
              </motion.div>
              <div>
                <h4 className="font-bold text-neutral-dark mb-2">
                  {tip.title}
                </h4>
                <p className="text-sm text-neutral leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

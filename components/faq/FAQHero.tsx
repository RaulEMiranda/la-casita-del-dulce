// src/components/faq/FAQHero.tsx

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  HelpCircle,
  MessageCircle,
  Lightbulb,
  Sparkles,
  Clock,
} from "lucide-react";
import { Container } from "../ui/Container";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const scaleRotate: Variants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -180 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const floatVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 0.1,
    y: 0,
    transition: {
      duration: 0.6,
      y: {
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
  },
};

export const FAQHero = () => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Image with Opacity */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FrZXxlbnwwfHwwfHx8MA%3D%3D"
          alt="Fondo de preguntas frecuentes"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/5 to-black/50"></div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10"
          variants={floatVariant}
          initial="hidden"
          animate="visible"
        >
          <HelpCircle className="w-20 h-20 text-primary" />
        </motion.div>
        <motion.div
          className="absolute top-20 right-20"
          variants={floatVariant}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <MessageCircle className="w-20 h-20 text-secondary" />
        </motion.div>
        <motion.div
          className="absolute bottom-10 left-1/4"
          variants={floatVariant}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <Lightbulb className="w-20 h-20 text-accent-dark" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-1/3"
          variants={floatVariant}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
        >
          <Sparkles className="w-20 h-20 text-primary" />
        </motion.div>
      </div>

      <Container>
        <motion.div
          className="relative z-10 text-center"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* Main icon */}
          <motion.div
            className="flex justify-center mb-6"
            variants={scaleRotate}
          >
            <div className="bg-white/60 backdrop-blur-sm rounded-full p-6">
              <HelpCircle className="w-20 h-20 sm:w-24 sm:h-24 text-primary-dark" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-accent-light/90 mb-6"
            variants={fadeInUp}
          >
            Preguntas Frecuentes
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl text-accent-light max-w-3xl mx-auto mb-8"
            variants={fadeInUp}
          >
            Encuentra respuestas rápidas a las preguntas más comunes sobre
            nuestros productos, pedidos, entregas y más. ¡Estamos aquí para
            ayudarte!
          </motion.p>

          {/* Quick stats */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-12"
            variants={staggerContainer}
          >
            {[
              { icon: Clock, text: "Respuesta inmediata" },
              { icon: MessageCircle, text: "Atención personalizada" },
              { icon: Sparkles, text: "Contacto directo" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex justify-center mb-2">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm text-neutral font-semibold">
                  {stat.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

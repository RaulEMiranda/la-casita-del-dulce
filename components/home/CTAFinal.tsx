// components/home/CTAFinal.tsx

"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FiPhone, FiClock, FiMapPin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const CTAFinal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-primary rounded-3xl p-12 lg:p-16 text-center mb-16 relative overflow-hidden"
        >
          {/* Decoraciones sutiles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                ¿Lista para hacer tu pedido?
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Contáctanos ahora y hagamos realidad el postre de tus sueños
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href="https://wa.me/51999999999?text=¡Hola!%20Quiero%20hacer%20un%20pedido%20🍰"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="accent"
                  className="text-xl px-12 py-6 shadow-2xl hover:scale-105 transition-transform"
                >
                  <FaWhatsapp className="text-3xl" />
                  Pedir por WhatsApp
                </Button>
              </a>
            </motion.div>

            {/* Nota de tiempo */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 inline-block bg-white/10 backdrop-blur-sm rounded-full px-6 py-3"
            >
              <p className="text-white/90 text-sm">
                ⏰ Pedidos con 24-48 horas de anticipación
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Información de contacto */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Horarios */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface rounded-2xl p-8 border border-neutral-light hover:shadow-lg transition-all"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <FiClock className="text-3xl text-primary" />
            </div>
            <h3 className="text-xl font-bold text-neutral-dark mb-4">
              Horario de Atención
            </h3>
            <div className="space-y-3 text-neutral">
              <div className="flex justify-between">
                <span className="font-semibold">Lunes - Viernes</span>
                <span>9am - 8pm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Sábados</span>
                <span>9am - 6pm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Domingos</span>
                <span className="text-neutral-light">Solo entregas</span>
              </div>
            </div>
          </motion.div>

          {/* Contacto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-surface rounded-2xl p-8 border border-neutral-light hover:shadow-lg transition-all"
          >
            <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
              <FiPhone className="text-3xl text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-neutral-dark mb-4">
              Contáctanos
            </h3>
            <div className="space-y-3">
              <a
                href="tel:+51999999999"
                className="block text-lg font-bold text-primary hover:text-primary-dark transition-colors"
              >
                +51 999 999 999
              </a>
              <a
                href="mailto:info@lacasitadeldulce.com"
                className="flex items-center gap-2 text-neutral hover:text-primary transition-colors"
              >
                <FiMail />
                info@lacasitadeldulce.com
              </a>
              <div className="flex gap-3 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-neutral-light/30 hover:bg-primary hover:text-white rounded-lg flex items-center justify-center transition-all"
                >
                  📷
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-neutral-light/30 hover:bg-primary hover:text-white rounded-lg flex items-center justify-center transition-all"
                >
                  📘
                </a>
              </div>
            </div>
          </motion.div>

          {/* Zona de entrega */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-surface rounded-2xl p-8 border border-neutral-light hover:shadow-lg transition-all"
          >
            <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
              <FiMapPin className="text-3xl text-accent-dark" />
            </div>
            <h3 className="text-xl font-bold text-neutral-dark mb-4">
              Zona de Entrega
            </h3>
            <div className="space-y-2 text-neutral">
              <p className="font-semibold text-neutral-dark">
                Lima Metropolitana
              </p>
              <div className="text-sm space-y-1">
                <p>✓ San Isidro, Miraflores, Surco</p>
                <p>✓ La Molina, San Borja, Barranco</p>
                <p>✓ Jesús María, Lince, Magdalena</p>
                <p className="text-primary font-semibold pt-2">
                  Consulta por otros distritos
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

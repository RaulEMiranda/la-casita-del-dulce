// components/promociones/PromocionDelMes.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Percent, Check, Gift } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function PromocionDelMes() {
  return (
    <Section>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative bg-linear-to-br from-primary-light to-secondary-light rounded-2xl overflow-hidden shadow-medium"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="p-8 sm:p-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-semibold text-primary mb-4"
            >
              <Percent className="w-4 h-4" />
              Promoción del Mes
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-3xl sm:text-4xl font-bold text-neutral-dark mb-4"
            >
              ¡Combo Cumpleaños Perfecto!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-neutral-dark mb-6"
            >
              Torta de 25 porciones + 3 docenas de cupcakes + decoración
              temática personalizada
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-baseline gap-3 mb-6"
            >
              <span className="text-4xl font-bold text-primary">S/ 210</span>
              <span className="text-2xl text-neutral line-through">S/ 280</span>
              <span className="px-3 py-1 bg-white rounded-full text-sm font-semibold text-primary">
                25% OFF
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-3 mb-8"
            >
              {[
                "Válido hasta fin de mes",
                "Incluye entrega gratis en Lima",
                "Personalización sin costo adicional",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-2 text-neutral-dark"
                >
                  <Check className="w-5 h-5 text-success" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <Button size="lg" className="w-full sm:w-auto">
                <Gift className="w-5 h-5" />
                Solicitar por WhatsApp
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-80 md:h-full"
          >
            <img
              src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80"
              alt="Promoción del mes"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}

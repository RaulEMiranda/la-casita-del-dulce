// components/promociones/CalendarioTemporada.tsx
"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  LucideIcon,
  Heart,
  Sparkles,
  PartyPopper,
  Gift,
  Calendar,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface FechaEspecial {
  fecha: string;
  evento: string;
  promocion: string;
  icono: LucideIcon;
  color: "primary" | "secondary" | "accent";
}

const fechasData: FechaEspecial[] = [
  {
    fecha: "14 Febrero",
    evento: "San Valentín",
    promocion: "20% en tortas de chocolate y fresas",
    icono: Heart,
    color: "primary",
  },
  {
    fecha: "2do Dom Mayo",
    evento: "Día de la Madre",
    promocion: "Descuento especial en combos",
    icono: Sparkles,
    color: "secondary",
  },
  {
    fecha: "28-29 Julio",
    evento: "Fiestas Patrias",
    promocion: "Tortas temáticas + delivery gratis",
    icono: PartyPopper,
    color: "accent",
  },
  {
    fecha: "Diciembre",
    evento: "Navidad",
    promocion: "Panetones artesanales disponibles",
    icono: Gift,
    color: "primary",
  },
];

const colorClasses = {
  primary: "bg-primary-light text-primary-dark",
  secondary: "bg-secondary-light text-secondary-dark",
  accent: "bg-accent-light text-accent-dark",
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function CalendarioTemporada() {
  return (
    <Section
      title="Calendario de Temporada"
      subtitle="No te pierdas nuestras promociones especiales durante todo el año"
      background="alt"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {fechasData.map((fecha, index) => {
          const Icon = fecha.icono;

          return (
            <motion.div key={index} variants={itemVariants}>
              <Card hover className="text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full ${
                    colorClasses[fecha.color]
                  } flex items-center justify-center`}
                >
                  <Icon className="w-8 h-8" />
                </div>

                <div className="text-sm font-semibold text-neutral mb-1">
                  {fecha.fecha}
                </div>

                <h3 className="text-xl font-bold text-neutral-dark mb-3">
                  {fecha.evento}
                </h3>

                <p className="text-neutral text-sm">{fecha.promocion}</p>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-12 text-center"
      >
        <p className="text-neutral mb-4">
          ¿Quieres estar al día con todas nuestras promociones especiales?
        </p>
        <Button size="lg" variant="outline">
          <Calendar className="w-5 h-5" />
          Suscríbete a Nuestro Calendario
        </Button>
      </motion.div>
    </Section>
  );
}

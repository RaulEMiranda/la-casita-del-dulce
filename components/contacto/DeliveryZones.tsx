// src/components/contact/DeliveryZones.tsx

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Card } from "../ui/Card";
import {
  MapPin,
  Clock,
  CheckCircle,
  ChevronDown,
  Shield,
  Tag,
  AlertCircle,
} from "lucide-react";

interface DeliveryZone {
  zone: string;
  districts: string[];
  price: number;
  estimatedTime: string;
  minOrder?: number;
}

interface DeliveryZonesProps {
  className?: string;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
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

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const DeliveryZones = ({ className = "" }: DeliveryZonesProps) => {
  const [selectedZone, setSelectedZone] = useState<number | null>(null);

  const deliveryZones: DeliveryZone[] = [
    {
      zone: "Zona 1 - Lima Centro",
      districts: ["Miraflores", "San Isidro", "Barranco", "Surco", "La Molina"],
      price: 10,
      estimatedTime: "45-60 min",
      minOrder: 50,
    },
    {
      zone: "Zona 2 - Lima Moderna",
      districts: [
        "San Borja",
        "Jesús María",
        "Lince",
        "Magdalena",
        "San Miguel",
      ],
      price: 15,
      estimatedTime: "60-75 min",
      minOrder: 60,
    },
    {
      zone: "Zona 3 - Lima Norte",
      districts: [
        "Los Olivos",
        "Independencia",
        "San Martín de Porres",
        "Comas",
      ],
      price: 20,
      estimatedTime: "75-90 min",
      minOrder: 80,
    },
    {
      zone: "Zona 4 - Lima Sur",
      districts: [
        "Villa El Salvador",
        "Villa María del Triunfo",
        "San Juan de Miraflores",
      ],
      price: 20,
      estimatedTime: "75-90 min",
      minOrder: 80,
    },
    {
      zone: "Zona 5 - Lima Este",
      districts: ["Ate", "Santa Anita", "El Agustino", "San Luis"],
      price: 18,
      estimatedTime: "70-85 min",
      minOrder: 70,
    },
  ];

  const benefits = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Entrega Segura",
      desc: "Empaque especial para cada producto",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Puntualidad",
      desc: "Respetamos el horario acordado",
    },
    {
      icon: <Tag className="w-8 h-8" />,
      title: "Sin Cargo Extra",
      desc: "Delivery gratis superando el mínimo",
    },
  ];

  return (
    <div className={className}>
      {/* Header */}
      <motion.div
        className="text-center mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <motion.h2
          className="text-4xl font-bold text-neutral-dark mb-3"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Zonas de Entrega
        </motion.h2>
        <motion.p
          className="text-lg text-neutral max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Realizamos entregas a domicilio en diversos distritos de Lima. Conoce
          los costos y tiempos estimados para tu zona.
        </motion.p>
      </motion.div>

      {/* Beneficios de delivery */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            variants={scaleIn}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Card hover>
              <div className="text-center">
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-primary-light rounded-full text-primary mb-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-lg font-bold text-neutral-dark mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-neutral">{benefit.desc}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Zonas de delivery */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {deliveryZones.map((zone, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Card
              hover
              className={`cursor-pointer transition-all duration-300 ${
                selectedZone === index ? "ring-2 ring-primary shadow-lg" : ""
              }`}
              onClick={() =>
                setSelectedZone(selectedZone === index ? null : index)
              }
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-neutral-dark mb-1">
                    {zone.zone}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-neutral">
                    <MapPin className="w-4 h-4" />
                    <span>{zone.districts.length} distritos</span>
                  </div>
                </div>

                <div className="text-right">
                  <motion.div
                    className="text-2xl font-bold text-primary"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    S/ {zone.price}
                  </motion.div>
                  <div className="text-xs text-neutral">delivery</div>
                </div>
              </div>

              {/* Info expandible */}
              <AnimatePresence>
                {selectedZone === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-neutral-light space-y-3">
                      {/* Distritos */}
                      <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="text-sm font-semibold text-neutral-dark mb-2">
                          Distritos incluidos:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {zone.districts.map((district, idx) => (
                            <motion.span
                              key={idx}
                              className="px-3 py-1 bg-primary-light/30 text-primary text-xs rounded-full"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.1 + idx * 0.05 }}
                            >
                              {district}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>

                      {/* Tiempo estimado */}
                      <motion.div
                        className="flex items-center gap-2 text-sm"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Clock className="w-4 h-4 text-neutral" />
                        <span className="text-neutral">
                          Tiempo estimado:{" "}
                          <strong className="text-neutral-dark">
                            {zone.estimatedTime}
                          </strong>
                        </span>
                      </motion.div>

                      {/* Pedido mínimo */}
                      {zone.minOrder && (
                        <motion.div
                          className="flex items-center gap-2 text-sm"
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span className="text-neutral">
                            Pedido mínimo:{" "}
                            <strong className="text-success">
                              S/ {zone.minOrder}
                            </strong>{" "}
                            para delivery gratis
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Indicador de expandir/contraer */}
              <div className="flex items-center justify-center mt-4 pt-3 border-t border-neutral-light">
                <span className="text-xs text-neutral flex items-center gap-1">
                  {selectedZone === index
                    ? "Click para contraer"
                    : "Click para ver detalles"}
                  <motion.div
                    animate={{ rotate: selectedZone === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </span>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Nota importante */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
      >
        <Card className="mt-8 bg-accent-light/20 border-l-4 border-accent-dark">
          <div className="flex gap-4">
            <AlertCircle className="w-6 h-6 text-accent-dark shrink-0" />
            <div>
              <h4 className="font-semibold text-neutral-dark mb-1">
                Información importante
              </h4>
              <ul className="text-sm text-neutral space-y-1">
                <li>
                  • Los pedidos deben realizarse con 24-48 horas de anticipación
                </li>
                <li>
                  • Para entregas fuera de estas zonas, consultar disponibilidad
                </li>
                <li>• Los tiempos pueden variar según el tráfico de Lima</li>
                <li>
                  • Delivery gratis al superar el pedido mínimo de cada zona
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

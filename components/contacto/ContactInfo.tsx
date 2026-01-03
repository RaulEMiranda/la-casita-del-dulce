// src/components/contact/ContactInfo.tsx

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Card } from "../ui/Card";
import { Clock, ChevronRight } from "lucide-react";
import { FaWhatsapp, FaEnvelope, FaInstagram } from "react-icons/fa";

interface ContactInfoProps {
  className?: string;
}

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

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
      staggerChildren: 0.15,
    },
  },
};

export const ContactInfo = ({ className = "" }: ContactInfoProps) => {
  const contactMethods = [
    {
      icon: <FaWhatsapp className="w-8 h-8" />,
      title: "WhatsApp",
      value: "+51 987 654 321",
      description: "Respuesta inmediata para tus pedidos",
      link: "https://wa.me/51987654321",
      color: "text-[#25D366]",
    },
    {
      icon: <FaEnvelope className="w-8 h-8" />,
      title: "Correo Electrónico",
      value: "lacasitadeldulce@gmail.com",
      description: "Para pedidos grandes y cotizaciones",
      link: "mailto:lacasitadeldulce@gmail.com",
      color: "text-primary",
    },
    {
      icon: <FaInstagram className="w-8 h-8" />,
      title: "Instagram",
      value: "@lacasitadeldulce",
      description: "Síguenos para ver nuestras creaciones",
      link: "https://instagram.com/lacasitadeldulce",
      color: "text-[#E4405F]",
    },
  ];

  const schedule = [
    { day: "Lunes - Viernes", hours: "9:00 AM - 8:00 PM", available: true },
    { day: "Sábado", hours: "9:00 AM - 6:00 PM", available: true },
    { day: "Domingo", hours: "Solo entregas programadas", available: false },
  ];

  return (
    <div className={className}>
      {/* Header con diseño asimétrico */}
      <motion.div
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInLeft}
      >
        <div className="inline-block">
          <motion.h2
            className="text-5xl font-bold text-neutral-dark mb-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hablemos
          </motion.h2>
          <motion.div
            className="h-1 bg-linear-to-r from-primary to-secondary rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          />
        </div>
        <motion.p
          className="text-lg text-neutral mt-4 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Estamos aquí para hacer realidad tus momentos dulces. Contáctanos por
          tu medio favorito.
        </motion.p>
      </motion.div>

      {/* Métodos de contacto */}
      <motion.div
        className="space-y-6 mb-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {contactMethods.map((method, index) => (
          <motion.a
            key={index}
            href={method.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
            variants={fadeInUp}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <Card
              hover
              className="border-l-4 border-transparent hover:border-primary"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className={`${method.color} shrink-0`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {method.icon}
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-neutral-dark mb-1">
                    {method.title}
                  </h3>
                  <p className="text-primary font-medium mb-1">
                    {method.value}
                  </p>
                  <p className="text-sm text-neutral">{method.description}</p>
                </div>
                <motion.div
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight className="w-5 h-5 text-neutral-light group-hover:text-primary transition-colors shrink-0" />
                </motion.div>
              </div>
            </Card>
          </motion.a>
        ))}
      </motion.div>

      {/* Horario de atención */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
      >
        <Card>
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Clock className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-bold text-neutral-dark">
              Horario de Atención
            </h3>
          </motion.div>
          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {schedule.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between py-2 border-b border-neutral-light last:border-0"
                variants={fadeInUp}
              >
                <span className="text-neutral-dark font-medium">
                  {item.day}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm ${
                      item.available ? "text-neutral" : "text-warning"
                    }`}
                  >
                    {item.hours}
                  </span>
                  <motion.div
                    className={`w-2 h-2 rounded-full ${
                      item.available ? "bg-success" : "bg-warning"
                    }`}
                    animate={{
                      scale: item.available ? [1, 1.2, 1] : 1,
                      opacity: item.available ? [1, 0.7, 1] : 1,
                    }}
                    transition={{
                      duration: 2,
                      repeat: item.available ? Infinity : 0,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
};

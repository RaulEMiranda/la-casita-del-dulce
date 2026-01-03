// src/components/faq/FAQQuickContact.tsx

import React from "react";
import { motion, type Variants } from "framer-motion";
import { MessageCircle, Mail, Instagram, Phone } from "lucide-react";

interface ContactMethod {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: string;
  link: string;
  colorClass: string;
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
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const contactMethods: ContactMethod[] = [
  {
    icon: <MessageCircle className="w-8 h-8" />,
    title: "WhatsApp",
    description: "Respuesta inmediata",
    action: "Enviar mensaje",
    link: "https://wa.me/51999999999?text=Hola!%20Tengo%20una%20pregunta",
    colorClass: "bg-[#25D366] hover:bg-[#1ea952]",
  },
  {
    icon: <Mail className="w-8 h-8" />,
    title: "Correo",
    description: "Pedidos corporativos",
    action: "Enviar email",
    link: "mailto:lacasitadeldulce@gmail.com",
    colorClass: "bg-secondary hover:bg-secondary-dark",
  },
  {
    icon: <Instagram className="w-8 h-8" />,
    title: "Instagram",
    description: "Ver nuestros productos",
    action: "Seguir",
    link: "https://instagram.com/lacasitadeldulce",
    colorClass:
      "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] hover:opacity-90",
  },
];

export const FAQQuickContact = () => {
  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-lg border-2 border-primary-light"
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
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="bg-primary-light/20 rounded-full p-4">
            <Phone className="w-12 h-12 text-primary" />
          </div>
        </motion.div>
        <motion.h3
          className="text-2xl sm:text-3xl font-bold text-neutral-dark mb-2"
          variants={fadeInUp}
        >
          ¿Prefieres contactarnos directamente?
        </motion.h3>
        <motion.p className="text-neutral" variants={fadeInUp}>
          Elige tu método favorito de comunicación
        </motion.p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        variants={staggerContainer}
      >
        {contactMethods.map((method, index) => (
          <motion.a
            key={index}
            href={method.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 shadow-md transition-all duration-300 border-2 border-transparent hover:border-primary-light"
            variants={fadeInUp}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-center">
              <motion.div
                className="flex justify-center mb-3 text-primary"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                {method.icon}
              </motion.div>
              <h4 className="font-bold text-neutral-dark text-lg mb-1">
                {method.title}
              </h4>
              <p className="text-sm text-neutral mb-4">{method.description}</p>
              <motion.div
                className={`${method.colorClass} text-white px-4 py-2 rounded-lg font-semibold text-sm inline-block`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {method.action}
              </motion.div>
            </div>
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        className="mt-8 pt-8 border-t-2 border-primary-light/20 text-center"
        variants={fadeInUp}
      >
        <p className="text-sm text-neutral mb-2">
          📅 <span className="font-semibold">Horario de atención:</span>
        </p>
        <motion.div
          className="flex flex-wrap justify-center gap-4 text-sm"
          variants={staggerContainer}
        >
          {[
            { label: "Lun-Vie", time: "9am - 8pm" },
            { label: "Sábados", time: "9am - 6pm" },
            { label: "Domingos", time: "Solo entregas" },
          ].map((schedule, index) => (
            <motion.div
              key={index}
              className="bg-accent-light px-4 py-2 rounded-full"
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
            >
              <span className="font-semibold">{schedule.label}:</span>{" "}
              {schedule.time}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

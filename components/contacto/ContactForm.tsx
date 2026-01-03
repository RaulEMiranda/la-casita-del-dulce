// src/components/contact/ContactForm.tsx

"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Send, Loader2, Info } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  consultType: string;
  message: string;
}

interface ContactFormProps {
  className?: string;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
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

export const ContactForm = ({ className = "" }: ContactFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    consultType: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const consultTypes = [
    "Pedido de torta personalizada",
    "Consulta de precios",
    "Pedido corporativo",
    "Consulta sobre delivery",
    "Alergias e intolerancias",
    "Otro",
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar error del campo cuando el usuario escribe
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "El teléfono es requerido";
    } else if (!/^\d{9}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Ingresa un teléfono válido (9 dígitos)";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El correo es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Ingresa un correo válido";
    }

    if (!formData.consultType) {
      newErrors.consultType = "Selecciona un tipo de consulta";
    }

    if (!formData.message.trim()) {
      newErrors.message = "El mensaje es requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simular envío (aquí irían a WhatsApp o email)
    setTimeout(() => {
      // Crear mensaje para WhatsApp
      const message = `Hola! 👋

*Consulta desde el sitio web*

📋 *Tipo:* ${formData.consultType}
👤 *Nombre:* ${formData.name}
📞 *Teléfono:* ${formData.phone}
📧 *Email:* ${formData.email}

💬 *Mensaje:*
${formData.message}`;

      const whatsappUrl = `https://wa.me/51987654321?text=${encodeURIComponent(
        message
      )}`;
      window.open(whatsappUrl, "_blank");

      // Resetear formulario
      setFormData({
        name: "",
        phone: "",
        email: "",
        consultType: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <Card className={className}>
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-2xl font-bold text-neutral-dark mb-2">
          Envíanos un Mensaje
        </h3>
        <p className="text-neutral">
          Completa el formulario y nos comunicaremos contigo a la brevedad
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        className="space-y-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {/* Nombre */}
        <motion.div variants={fadeInUp}>
          <Input
            label="Nombre completo"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Ej: María García"
            disabled={isSubmitting}
          />
        </motion.div>

        {/* Teléfono y Email en grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={fadeInUp}
        >
          <Input
            label="Teléfono / WhatsApp"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="987 654 321"
            type="tel"
            disabled={isSubmitting}
          />

          <Input
            label="Correo electrónico"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="tu@email.com"
            type="email"
            disabled={isSubmitting}
          />
        </motion.div>

        {/* Tipo de consulta */}
        <motion.div variants={fadeInUp}>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Tipo de consulta
          </label>
          <select
            name="consultType"
            value={formData.consultType}
            onChange={handleChange}
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-lg border-2 border-neutral-light 
              focus:border-primary focus:outline-none transition-colors duration-300
              bg-white ${errors.consultType ? "border-error" : ""}`}
          >
            <option value="">Selecciona una opción</option>
            {consultTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.consultType && (
            <p className="mt-1 text-sm text-error">{errors.consultType}</p>
          )}
        </motion.div>

        {/* Mensaje */}
        <motion.div variants={fadeInUp}>
          <label className="block text-sm font-medium text-neutral-dark mb-2">
            Mensaje
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
            rows={5}
            placeholder="Cuéntanos en qué podemos ayudarte..."
            className={`w-full px-4 py-3 rounded-lg border-2 border-neutral-light 
              focus:border-primary focus:outline-none transition-colors duration-300
              bg-white placeholder:text-neutral-light resize-none ${
                errors.message ? "border-error" : ""
              }`}
          />
          {errors.message && (
            <p className="mt-1 text-sm text-error">{errors.message}</p>
          )}
        </motion.div>

        {/* Botón de envío */}
        <motion.div variants={fadeInUp}>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                Enviar Consulta
                <Send className="w-5 h-5" />
              </>
            )}
          </Button>
        </motion.div>

        {/* Nota informativa */}
        <motion.div
          className="flex items-start gap-2 p-4 bg-accent-light/30 rounded-lg"
          variants={fadeInUp}
        >
          <Info className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <p className="text-sm text-neutral">
            Al enviar este formulario, serás redirigido a WhatsApp para
            completar tu consulta. También puedes contactarnos directamente por
            los métodos mostrados arriba.
          </p>
        </motion.div>
      </motion.form>
    </Card>
  );
};

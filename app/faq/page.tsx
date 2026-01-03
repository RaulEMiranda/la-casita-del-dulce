// src/pages/FAQPage.tsx

"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { FAQHero } from "@/components/faq/FAQHero";
import { FAQCategory } from "@/components/faq/FAQCategory";
import { FAQSearch } from "@/components/faq/FAQSearch";
import { FAQTips } from "@/components/faq/FAQTips";
import { FAQQuickContact } from "@/components/faq/FAQQuickContact";
import {
  Package,
  CreditCard,
  Truck,
  Cake,
  AlertTriangle,
  Clock,
  DollarSign,
  Edit3,
  CheckCircle,
  Receipt,
  Banknote,
  FileText,
  Gift,
  MapPin,
  Bike,
  Calendar,
  UserCheck,
  Leaf,
  Stethoscope,
  Palette,
  Snowflake,
  Thermometer,
  Wheat,
  Milk,
  Sprout,
  Shield,
  MessageCircle,
  Phone,
  HelpCircle,
  Search,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

// Tipos
interface Question {
  question: string;
  answer: string;
  icon: React.ReactNode;
}

interface CategoryData {
  title: string;
  icon: React.ReactNode;
  color: "primary" | "secondary" | "accent" | "warning";
  questions: Question[];
}

type FAQDataType = {
  pedidos: CategoryData;
  pagos: CategoryData;
  entregas: CategoryData;
  productos: CategoryData;
  alergias: CategoryData;
};

// Variantes de animación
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
      staggerChildren: 0.2,
    },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const faqData: FAQDataType = {
  pedidos: {
    title: "Sobre Pedidos",
    icon: <Package className="w-full h-full" />,
    color: "primary",
    questions: [
      {
        question: "¿Con cuánto tiempo debo hacer mi pedido?",
        answer:
          "Para tortas personalizadas, recomendamos hacer tu pedido con 48-72 horas de anticipación. Las tortas clásicas necesitan 24 horas, y los bocaditos 12-24 horas. Si tienes un pedido urgente, ¡contáctanos! Haremos todo lo posible por ayudarte.",
        icon: <Clock className="w-5 h-5" />,
      },
      {
        question: "¿Cuál es el pedido mínimo?",
        answer:
          "No tenemos un pedido mínimo. Puedes pedir desde una docena de bocaditos hasta tortas grandes para eventos. Sin embargo, para delivery gratuito, el pedido debe ser mayor a S/50.",
        icon: <DollarSign className="w-5 h-5" />,
      },
      {
        question: "¿Puedo hacer cambios después de confirmar?",
        answer:
          "Sí, puedes hacer cambios hasta 24 horas antes de la entrega. Después de ese tiempo, los ingredientes ya están en proceso y no podemos garantizar modificaciones. Contáctanos lo antes posible por WhatsApp.",
        icon: <Edit3 className="w-5 h-5" />,
      },
      {
        question: "¿Cómo sé si mi pedido fue confirmado?",
        answer:
          "Una vez que recibamos tu pedido por WhatsApp, te enviaremos una confirmación con todos los detalles: descripción del producto, precio, fecha de entrega y monto de adelanto. También recibirás un recordatorio 24 horas antes de la entrega.",
        icon: <CheckCircle className="w-5 h-5" />,
      },
    ],
  },
  pagos: {
    title: "Sobre Pagos",
    icon: <CreditCard className="w-full h-full" />,
    color: "secondary",
    questions: [
      {
        question: "¿Qué métodos de pago aceptan?",
        answer:
          "Aceptamos Yape, Plin, transferencia bancaria y efectivo contra entrega. Para pedidos grandes, también podemos coordinar pagos por cuotas.",
        icon: <Banknote className="w-5 h-5" />,
      },
      {
        question: "¿Debo pagar todo por adelantado?",
        answer:
          "Pedimos un adelanto del 50% para separar tu pedido y comprar los ingredientes frescos. El 50% restante se paga al momento de la entrega. Para eventos grandes, podemos negociar condiciones especiales.",
        icon: <Receipt className="w-5 h-5" />,
      },
      {
        question: "¿Dan factura o boleta?",
        answer:
          "Sí, emitimos boleta de venta electrónica para todos nuestros pedidos. Si necesitas factura, indícanos tu RUC y razón social al momento de hacer el pedido.",
        icon: <FileText className="w-5 h-5" />,
      },
      {
        question: "¿Hay descuentos por cantidad?",
        answer:
          "¡Claro! Ofrecemos descuentos escalonados: 10% en pedidos de 5 docenas de bocaditos, 15% en 10 docenas, y precios especiales para tortas corporativas. También tenemos promociones mensuales que puedes consultar.",
        icon: <Gift className="w-5 h-5" />,
      },
    ],
  },
  entregas: {
    title: "Sobre Entregas",
    icon: <Truck className="w-full h-full" />,
    color: "accent",
    questions: [
      {
        question: "¿A qué zonas de Lima entregan?",
        answer:
          "Entregamos a toda Lima Metropolitana. Nuestras zonas principales son Lima Centro, San Isidro, Miraflores, San Borja, Surco, La Molina, Jesús María, Lince, Magdalena y Pueblo Libre. Para otros distritos, consulta disponibilidad.",
        icon: <MapPin className="w-5 h-5" />,
      },
      {
        question: "¿Cuánto cuesta el delivery?",
        answer:
          "El costo de delivery varía según el distrito: Lima Centro S/10, Distritos cercanos S/15, Distritos alejados S/20-25. ¡Delivery GRATIS en pedidos mayores a S/80!",
        icon: <Bike className="w-5 h-5" />,
      },
      {
        question: "¿Entregan en fin de semana?",
        answer:
          "Sí, entregamos sábados y domingos con entregas programadas. Los sábados de 9am-6pm y domingos solo entregas coordinadas con anticipación. Ten en cuenta que los fines de semana son nuestros días más solicitados.",
        icon: <Calendar className="w-5 h-5" />,
      },
      {
        question: "¿Puedo recoger mi pedido?",
        answer:
          "¡Por supuesto! Puedes recoger tu pedido en nuestro punto de producción en Lima. Al hacer tu pedido, coordinamos el horario de recojo. Esta opción no tiene costo adicional.",
        icon: <UserCheck className="w-5 h-5" />,
      },
    ],
  },
  productos: {
    title: "Sobre Productos",
    icon: <Cake className="w-full h-full" />,
    color: "primary",
    questions: [
      {
        question: "¿Trabajan con productos sin azúcar?",
        answer:
          "Sí, podemos preparar versiones con edulcorantes para todas nuestras tortas y postres. Usamos stevia o sucralosa de alta calidad. Solo indícanos al hacer tu pedido que necesitas la opción sin azúcar.",
        icon: <Leaf className="w-5 h-5" />,
      },
      {
        question: "¿Tienen opciones para diabéticos?",
        answer:
          "Sí, nuestras opciones sin azúcar son aptas para diabéticos. Sin embargo, siempre recomendamos consultar con tu médico ya que algunos ingredientes pueden contener carbohidratos naturales.",
        icon: <Stethoscope className="w-5 h-5" />,
      },
      {
        question: "¿Puedo personalizar cualquier torta?",
        answer:
          "¡Absolutamente! Personalizamos colores, decoraciones, mensajes, temas y sabores. Solo necesitamos que nos compartas tu idea y nosotras la hacemos realidad. Puedes enviarnos fotos de referencia por WhatsApp.",
        icon: <Palette className="w-5 h-5" />,
      },
      {
        question: "¿Cuánto dura el producto?",
        answer:
          "Las tortas con crema duran 3-4 días refrigeradas, los bocaditos secos hasta 7 días en recipiente hermético, y los postres peruanos 2-3 días refrigerados. Siempre te damos instrucciones de conservación con tu pedido.",
        icon: <Snowflake className="w-5 h-5" />,
      },
      {
        question: "¿Cómo conservo mi torta?",
        answer:
          "Las tortas con crema deben refrigerarse inmediatamente. Sácala del refrigerador 30 minutos antes de servir para mejor sabor. Mantenla cubierta para evitar que absorba olores. Nunca congeles tortas con decoraciones de fondant o merengue.",
        icon: <Thermometer className="w-5 h-5" />,
      },
    ],
  },
  alergias: {
    title: "Sobre Alergias",
    icon: <AlertTriangle className="w-full h-full" />,
    color: "warning",
    questions: [
      {
        question: "¿Tienen productos sin gluten?",
        answer:
          "Sí, podemos preparar tortas y bocaditos sin gluten usando harinas alternativas (arroz, almendra, maicena). Debes indicarlo al hacer tu pedido para que tomemos las precauciones necesarias en la preparación.",
        icon: <Wheat className="w-5 h-5" />,
      },
      {
        question: "¿Sin lactosa?",
        answer:
          "Sí, podemos usar leches vegetales (almendra, coco, soya) y mantequillas veganas. El sabor y textura se mantienen excelentes. Ideal para intolerantes a la lactosa o veganos.",
        icon: <Milk className="w-5 h-5" />,
      },
      {
        question: "¿Veganos?",
        answer:
          "¡Sí! Preparamos opciones 100% veganas sin huevos, lácteos ni miel. Usamos sustitutos de alta calidad que dan resultados deliciosos. Nuestras tortas veganas son tan ricas que nadie nota la diferencia.",
        icon: <Sprout className="w-5 h-5" />,
      },
      {
        question: "¿Cómo manejan las alergias?",
        answer:
          "Tomamos las alergias muy en serio. Cada pedido especial se prepara en área separada con utensilios limpios. Es importante que nos informes cualquier alergia al hacer tu pedido. Ten en cuenta que trabajamos con frutos secos, gluten y lácteos en nuestro espacio.",
        icon: <Shield className="w-5 h-5" />,
      },
    ],
  },
};

export const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase());
  };

  // Filtrar preguntas según la búsqueda
  const filterQuestions = (questions: Question[]) => {
    if (!searchQuery) return questions;
    return questions.filter(
      (q) =>
        q.question.toLowerCase().includes(searchQuery) ||
        q.answer.toLowerCase().includes(searchQuery)
    );
  };

  // Filtrar categorías completas con tipado correcto
  const filteredData = (
    Object.keys(faqData) as Array<keyof FAQDataType>
  ).reduce((acc, key) => {
    const value = faqData[key];
    const filteredQuestions = filterQuestions(value.questions);
    if (filteredQuestions.length > 0) {
      acc[key] = { ...value, questions: filteredQuestions };
    }
    return acc;
  }, {} as Partial<FAQDataType>);

  const hasResults = Object.keys(filteredData).length > 0;

  return (
    <div className="min-h-screen">
      <FAQHero />

      <Section background="default">
        <Container>
          <FAQSearch onSearch={handleSearch} />

          {searchQuery && !hasResults && (
            <motion.div
              className="text-center py-12"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <motion.div
                className="flex justify-center mb-4"
                variants={scaleIn}
              >
                <div className="bg-neutral-light/20 rounded-full p-6">
                  <Search className="w-16 h-16 text-neutral" />
                </div>
              </motion.div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-2">
                No encontramos resultados
              </h3>
              <p className="text-neutral mb-6">
                Intenta con otras palabras clave o contáctanos por WhatsApp
              </p>
              <motion.a
                href="https://wa.me/51999999999?text=Hola!%20Tengo%20una%20pregunta%20sobre..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-lg font-semibold shadow-md"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                Pregúntanos por WhatsApp
              </motion.a>
            </motion.div>
          )}

          {hasResults && (
            <motion.div
              className="space-y-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {Object.entries(filteredData).map(([key, value], index) => (
                <FAQCategory key={key} data={value} index={index} />
              ))}
            </motion.div>
          )}

          {/* Tips Section */}
          {!searchQuery && (
            <motion.div
              className="mt-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <FAQTips />
            </motion.div>
          )}

          {/* Quick Contact */}
          {!searchQuery && (
            <motion.div
              className="mt-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <FAQQuickContact />
            </motion.div>
          )}
        </Container>
      </Section>

      {/* CTA Final */}
      <Section background="gradient" className="text-center">
        <Container size="md">
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div className="flex justify-center mb-4" variants={scaleIn}>
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-6">
                <HelpCircle className="w-16 h-16 text-primary-dark" />
              </div>
            </motion.div>
            <motion.h2
              className="text-3xl sm:text-4xl font-bold text-neutral-dark"
              variants={fadeInUp}
            >
              ¿No encontraste lo que buscabas?
            </motion.h2>
            <motion.p
              className="text-lg text-neutral max-w-2xl mx-auto"
              variants={fadeInUp}
            >
              Estamos aquí para ayudarte. Escríbenos por WhatsApp y con gusto
              resolveremos todas tus dudas.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
              variants={fadeInUp}
            >
              <motion.a
                href="https://wa.me/51999999999?text=Hola!%20Tengo%20una%20pregunta%20sobre..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-lg font-semibold shadow-lg text-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-6 h-6" />
                Contactar por WhatsApp
              </motion.a>
            </motion.div>
            <motion.div
              className="pt-8 text-sm text-neutral"
              variants={fadeInUp}
            >
              <p className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                Horario de atención:
              </p>
              <p className="font-semibold">
                Lun-Vie: 9am - 8pm | Sábados: 9am - 6pm
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </Section>
    </div>
  );
};

export default FAQPage;

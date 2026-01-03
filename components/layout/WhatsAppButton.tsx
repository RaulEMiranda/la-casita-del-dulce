"use client";

import React, { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiX } from "react-icons/fi";

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Mostrar el botón después de 1 segundo
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Mostrar tooltip automáticamente la primera vez
      setTimeout(() => {
        setShowTooltip(true);
        // Ocultar tooltip después de 5 segundos
        setTimeout(() => setShowTooltip(false), 5000);
      }, 500);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const mensaje = encodeURIComponent(
      "¡Hola! Me interesa hacer un pedido. ¿Podrían ayudarme? 🍰"
    );
    const numero = "51999999999"; // Reemplazar con el número real
    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
  };

  return (
    <>
      {/* Botón Principal */}
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        {/* Tooltip personalizado */}
        <div
          className={`absolute bottom-full right-0 mb-4 transition-all duration-300 ${
            showTooltip
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          <div className="relative bg-white rounded-2xl shadow-2xl p-4 pr-10 min-w-70 animate-bounce">
            {/* Botón cerrar tooltip */}
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <FiX className="text-gray-400 text-sm" />
            </button>

            {/* Contenido del tooltip */}
            <div className="flex items-start gap-3">
              <div className="shrink-0 w-10 h-10 bg-linear-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center animate-pulse">
                <FaWhatsapp className="text-white text-xl" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800 mb-1">
                  ¿Tienes alguna duda?
                </p>
                <p className="text-xs text-gray-600">
                  Chatea con nosotras y haz tu pedido
                </p>
              </div>
            </div>

            {/* Flecha del tooltip */}
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white transform rotate-45"></div>
          </div>
        </div>

        {/* Botón de WhatsApp con animaciones únicas */}
        <button
          onClick={handleWhatsAppClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="group relative"
          aria-label="Contactar por WhatsApp"
        >
          {/* Anillos de pulso múltiples */}
          <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30"></span>
          <span className="absolute inset-0 rounded-full bg-green-400 animate-pulse opacity-20 animation-delay-300"></span>

          {/* Glow effect */}
          <span className="absolute inset-0 rounded-full bg-green-400 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></span>

          {/* Botón principal con gradiente */}
          <div className="relative bg-linear-to-br from-green-400 via-green-500 to-green-600 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300 group-hover:rotate-12">
            {/* Shine effect */}
            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Icono */}
            <FaWhatsapp className="relative text-white text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>

          {/* Badge de notificación */}
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
            <span className="text-white text-xs font-bold">1</span>
          </div>
        </button>

        {/* Texto decorativo que aparece al hover (solo desktop) */}
        <div className="hidden lg:block absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg">
            ¡Escríbenos ahora! 💬
          </div>
        </div>
      </div>

      {/* Versión mobile alternativa (opcional) */}
      <style jsx global>{`
        @media (max-width: 640px) {
          /* Asegurar que el botón sea visible en mobile */
          .fixed.bottom-6.right-6 {
            bottom: 1.5rem;
            right: 1.5rem;
          }
        }
      `}</style>
    </>
  );
};

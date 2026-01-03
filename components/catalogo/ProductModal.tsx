"use client";

import React from "react";
import { FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Product } from "@/types/product";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal = ({
  product,
  isOpen,
  onClose,
}: ProductModalProps) => {
  if (!isOpen || !product) return null;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hola! Me interesa el producto:\n\n` +
        `📦 ${product.name}\n` +
        `💰 ${product.price}\n` +
        `📏 ${product.portions}\n\n` +
        `¿Podrían darme más información?`
    );
    window.open(`https://wa.me/51999999999?text=${message}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-surface rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-neutral-light transition-colors"
        >
          <FiX className="text-xl text-neutral-dark" />
        </button>

        {/* Image */}
        <div className="relative h-64 sm:h-80 bg-neutral-light">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />

          {/* Category */}
          <div className="absolute top-4 left-4">
            <span className="px-4 py-2 bg-white text-primary text-sm font-bold rounded-full shadow-lg">
              {product.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Title and Price */}
          <div className="mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-dark mb-2">
              {product.name}
            </h2>
            <p className="text-4xl font-bold text-primary mb-2">
              {product.price}
            </p>
            {product.portions && (
              <p className="text-neutral">🍰 {product.portions}</p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-neutral-dark mb-2">
              Descripción
            </h3>
            <p className="text-neutral leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Ingredients */}
          {product.ingredients && product.ingredients.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-neutral-dark mb-3">
                Ingredientes Principales
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-accent-light text-accent-dark rounded-full text-sm font-medium"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Prep Time */}
          {product.prepTime && (
            <div className="p-4 bg-background rounded-xl mb-6">
              <p className="text-sm text-neutral mb-1">Tiempo de preparación</p>
              <p className="font-semibold text-neutral-dark">
                ⏰ {product.prepTime}
              </p>
            </div>
          )}

          {/* WhatsApp CTA */}
          <button
            onClick={handleWhatsApp}
            className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-[#20ba5a] transition-all hover-lift shadow-lg"
          >
            <FaWhatsapp className="text-2xl" />
            Pedir por WhatsApp
          </button>

          <p className="text-center text-sm text-neutral mt-4">
            💝 Todos nuestros productos son elaborados con ingredientes frescos
          </p>
        </div>
      </div>
    </div>
  );
};

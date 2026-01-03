"use client";

import { Product } from "@/types/product";
import React from "react";
import { FiShoppingCart, FiHeart } from "react-icons/fi";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onWhatsApp: (product: Product) => void;
}

export const ProductCard = ({
  product,
  onViewDetails,
  onWhatsApp,
}: ProductCardProps) => {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      `Hola! Me interesa el producto: ${product.name} - ${product.price}`
    );
    window.open(`https://wa.me/51999999999?text=${message}`, "_blank");
  };

  return (
    <div
      onClick={() => onViewDetails(product)}
      className="bg-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group h-full flex flex-col"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-48 sm:h-56 bg-neutral-light">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <button
              onClick={handleWhatsApp}
              className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
            >
              <FiShoppingCart />
              Pedir por WhatsApp
            </button>
          </div>
        </div>

        {/* Favorite Button */}
        <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors opacity-0 group-hover:opacity-100">
          <FiHeart />
        </button>

        {/* Category Tag */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white text-primary text-xs font-semibold rounded-full shadow-md">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <h3 className="text-lg sm:text-xl font-bold text-neutral-dark mb-2 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-sm text-neutral mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <p className="text-2xl font-bold text-primary">{product.price}</p>
            {product.portions && (
              <p className="text-xs text-neutral">
                {product.portions} porciones
              </p>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="px-4 py-2 bg-secondary text-white text-sm font-semibold rounded-lg hover:bg-secondary-dark transition-colors"
          >
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
};

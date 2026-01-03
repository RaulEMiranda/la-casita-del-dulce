// src/app/catalogo/page.tsx

"use client";

import React, { useState } from "react";

import { FlipBook } from "@/components/catalogo/FlipBook";
import { ProductModal } from "@/components/catalogo/ProductModal";
import { FeaturesSection } from "@/components/catalogo/FeaturesSection";
import { Product } from "@/types/product";
import { CatalogoHero } from "@/components/catalogo/CatalogoHero";
import { Container } from "@/components/ui/Container";
import { productsData } from "@/data/productsData";

export default function CatalogoPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Pequeño delay antes de limpiar el producto
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero with Full Width Background */}
      <CatalogoHero />

      {/* FlipBook Section */}
      <section id="catalogo-flipbook" className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="text-center mb-8 sm:mb-12 animate-fade-in-up">
            <span className="text-primary font-semibold text-sm sm:text-base mb-3 block">
              Catálogo Interactivo
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-dark mb-4">
              Descubre Nuestros Productos
            </h2>
            <p className="text-neutral max-w-2xl mx-auto">
              Pasa las páginas del libro para explorar toda nuestra variedad
            </p>
          </div>

          <div className="flex justify-center">
            <FlipBook
              products={productsData}
              onViewDetails={handleViewDetails}
            />
          </div>
        </Container>
      </section>

      {/* Features & Benefits Section */}
      <FeaturesSection />

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </main>
  );
}

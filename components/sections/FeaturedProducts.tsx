"use client";

import ProductGrid from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/button";
import { featuredProducts, getNewProducts, getPromotionProducts } from "@/data";
import { motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";

const FeaturedProducts = () => {
  const promotionProducts = getPromotionProducts();
  const newProducts = getNewProducts();

  const scrollToCategories = () => {
    const element = document.querySelector("#categorias");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="produtos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Produtos em Destaque</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Coleção{" "}
            <span className="bg-gradient-to-r from-amber-300 to-pink-600 bg-clip-text text-transparent">
              Primavera
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Descubra peças exclusivas da Kativeiro Jeans que combinam estilo
            contemporâneo, qualidade superior e o conforto que você merece.
          </p>
        </motion.div>

        {/* Promotion Products */}
        {promotionProducts.length > 0 && (
          <div className="mb-16">
            <motion.div
              className="flex items-center justify-center space-x-3 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Zap className="w-6 h-6 text-red-500" />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                Ofertas <span className="text-red-600">Especiais</span>
              </h3>
              <Zap className="w-6 h-6 text-red-500" />
            </motion.div>
            <ProductGrid
              products={promotionProducts}
              maxItems={4}
              className="mb-8"
            />
          </div>
        )}

        {/* New Products */}
        {newProducts.length > 0 && (
          <div className="mb-16">
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Últimos <span className="text-green-600">Lançamentos</span>
              </h3>
              <p className="text-gray-600">
                Confira as novidades que acabaram de chegar
              </p>
            </motion.div>
            <ProductGrid products={newProducts} maxItems={4} className="mb-8" />
          </div>
        )}

        {/* All Featured Products */}
        <div className="mb-12">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Produtos em <span className="text-blue-600">Destaque</span>
            </h3>
            <p className="text-gray-600">Nossa seleção especial para você</p>
          </motion.div>
          <ProductGrid products={featuredProducts} />
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Quer ver mais produtos?
            </h3>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Explore nossas categorias completas e encontre a peça perfeita
              para o seu estilo.
            </p>
            <Button
              onClick={scrollToCategories}
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Ver Todas as Categorias
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

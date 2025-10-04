"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { categories, getProductsByCategory } from "@/data";
import { motion } from "framer-motion";
import { ArrowRight, Palette, Scissors, Shirt } from "lucide-react";
import Image from "next/image";

const Categories = () => {
  const handleCategoryView = (categoryId: string) => {
    // Encontrar a seção de produtos e rolar até ela
    const productsSection = document.querySelector("#produtos");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });

      // Disparar um evento customizado para filtrar por categoria
      const categoryFilterEvent = new CustomEvent("filterByCategory", {
        detail: { categoryId },
      });
      window.dispatchEvent(categoryFilterEvent);
    }
  };

  const categoryIcons: Record<
    string,
    React.ComponentType<{ className?: string }>
  > = {
    bones: Palette,
    calcas: Scissors,
    bermudas: Shirt,
    camisetas: Shirt,
    jaquetas: Scissors,
    acessorios: Palette,
  };

  return (
    <section id="categorias" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full text-sm font-medium">
            <Palette className="w-4 h-4" />
            <span>Nossas Categorias</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Explore Nossa <span className="text-blue-600">Variedade</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Da elegância do jeans premium aos básicos essenciais, temos tudo que
            você precisa para criar looks únicos e expressivos.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => {
            const IconComponent = categoryIcons[category.id] || Palette;
            const productsCount = getProductsByCategory(category.id).length;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                      <div className="transform transition-transform duration-300 group-hover:translate-y-[-8px]">
                        <div className="flex items-center space-x-2 mb-2">
                          <IconComponent className="w-5 h-5 text-blue-400" />
                          <span className="text-sm font-medium text-blue-300">
                            {productsCount}{" "}
                            {productsCount === 1 ? "produto" : "produtos"}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-300 transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-gray-200 text-sm leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Hover Button */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <motion.button
                        onClick={() => handleCategoryView(category.id)}
                        className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ArrowRight className="w-5 h-5 text-gray-700" />
                      </motion.button>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <Button
                      onClick={() => handleCategoryView(category.id)}
                      className="w-full bg-gray-900 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                    >
                      <span>Ver {category.name.toLowerCase()}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-4xl font-bold text-blue-600">100+</div>
              <div className="text-gray-700 font-medium">Modelos Únicos</div>
              <div className="text-sm text-gray-500">
                Variedade para todos os gostos
              </div>
            </motion.div>

            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-4xl font-bold text-blue-600">4</div>
              <div className="text-gray-700 font-medium">
                Categorias Principais
              </div>
              <div className="text-sm text-gray-500">
                Desde jeans até acessórios
              </div>
            </motion.div>

            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-4xl font-bold text-blue-600">100%</div>
              <div className="text-gray-700 font-medium">Qualidade Premium</div>
              <div className="text-sm text-gray-500">
                Produtos selecionados Kativeiro
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;

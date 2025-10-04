"use client";

import ProductFilters from "@/components/filters/ProductFilters";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ProductGrid from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { featuredProducts, filterProducts } from "@/data";
import type { ProductFilter } from "@/types";
import { motion } from "framer-motion";
import { Grid, List, SortAsc } from "lucide-react";
import { useMemo, useState } from "react";

type SortOption =
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "featured";

const ProductsPage = () => {
  const [filters, setFilters] = useState<ProductFilter>({});
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProducts = useMemo(() => {
    let products = filterProducts(featuredProducts, filters);

    // Apply sorting
    switch (sortBy) {
      case "name-asc":
        products = products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        products = products.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        products = products.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        products = products.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        products = products.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        });
        break;
      case "featured":
        products = products.sort((a, b) => {
          if (a.destaque && !b.destaque) return -1;
          if (!a.destaque && b.destaque) return 1;
          return 0;
        });
        break;
      default:
        break;
    }

    return products;
  }, [filters, sortBy]);

  const sortOptions = [
    { value: "featured", label: "Em Destaque" },
    { value: "newest", label: "Mais Novos" },
    { value: "price-asc", label: "Menor Preço" },
    { value: "price-desc", label: "Maior Preço" },
    { value: "name-asc", label: "A-Z" },
    { value: "name-desc", label: "Z-A" },
  ];

  return (
    <section id="collection" className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8 mt-20">
        {/* Page Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossa Coleção Completa
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore todos os nossos produtos e encontre a peça perfeita para seu
            estilo
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters
              filters={filters}
              onFiltersChange={setFilters}
              productCount={filteredProducts.length}
            />
          </div>

          {/* Products Section */}
          <div className="lg:col-span-3 space-y-6">
            {/* Controls Bar */}
            <motion.div
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-lg shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1
                    ? "produto encontrado"
                    : "produtos encontrados"}
                </span>
              </div>

              <div className="flex items-center space-x-4">
                {/* Sort Select */}
                <Select
                  value={sortBy}
                  onValueChange={(value: SortOption) => setSortBy(value)}
                >
                  <SelectTrigger className="w-48">
                    <SortAsc className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* View Mode Toggle */}
                <div className="flex border rounded-lg overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-none"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Products Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {filteredProducts.length > 0 ? (
                <ProductGrid
                  products={filteredProducts}
                  showAll={true}
                  className={
                    viewMode === "list"
                      ? "grid-cols-1 sm:grid-cols-1 lg:grid-cols-1"
                      : ""
                  }
                />
              ) : (
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="max-w-md mx-auto">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <Grid className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Nenhum produto encontrado
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Tente ajustar os filtros para encontrar o que você
                      procura.
                    </p>
                    <Button onClick={() => setFilters({})}>
                      Limpar Filtros
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </section>
  );
};

export default ProductsPage;

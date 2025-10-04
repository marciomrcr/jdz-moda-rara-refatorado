"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { categories, collections } from "@/data";
import type { ProductFilter } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, Filter, X } from "lucide-react";
import React, { useEffect, useState } from "react";

interface ProductFiltersProps {
  filters: ProductFilter;
  onFiltersChange: (filters: ProductFilter) => void;
  productCount: number;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  productCount,
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["categories", "gender"])
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const genderOptions = [
    { id: "feminino", name: "Feminino" },
    { id: "masculino", name: "Masculino" },
    { id: "unissex", name: "Unissex" },
  ];

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const updateFilter = (key: keyof ProductFilter, value: unknown) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const toggleArrayFilter = (
    key: "categories" | "gender" | "collections",
    value: string
  ) => {
    const currentValues = filters[key] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];

    updateFilter(key, newValues.length > 0 ? newValues : undefined);
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.categories?.length) count += filters.categories.length;
    if (filters.gender?.length) count += filters.gender.length;
    if (filters.collections?.length) count += filters.collections.length;
    if (filters.isNew) count++;
    if (filters.destaque) count++;
    return count;
  };

  // Loading state para evitar erro de hidratação
  if (!isMounted) {
    return (
      <div className="space-y-4">
        <div className="lg:hidden">
          <div className="w-full h-10 bg-gray-200 animate-pulse rounded-md"></div>
        </div>
        <div className="hidden lg:block">
          <div className="w-full h-96 bg-gray-200 animate-pulse rounded-md"></div>
        </div>
      </div>
    );
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}

      {/* Categories */}
      <div className="space-y-3">
        <button
          onClick={() => toggleSection("categories")}
          className="flex items-center justify-between w-full text-left font-semibold text-gray-900"
        >
          <span>Categorias</span>
          {expandedSections.has("categories") ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        <AnimatePresence>
          {expandedSections.has("categories") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 overflow-hidden"
            >
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center space-x-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={filters.categories?.includes(category.id) || false}
                    onChange={() =>
                      toggleArrayFilter("categories", category.id)
                    }
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Gender */}
      <div className="space-y-3">
        <button
          onClick={() => toggleSection("gender")}
          className="flex items-center justify-between w-full text-left font-semibold text-gray-900"
        >
          <span>Gênero</span>
          {expandedSections.has("gender") ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        <AnimatePresence>
          {expandedSections.has("gender") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 overflow-hidden"
            >
              {genderOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center space-x-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={filters.gender?.includes(option.id) || false}
                    onChange={() => toggleArrayFilter("gender", option.id)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                    {option.name}
                  </span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collections */}
      <div className="space-y-3">
        <button
          onClick={() => toggleSection("collections")}
          className="flex items-center justify-between w-full text-left font-semibold text-gray-900"
        >
          <span>Coleções</span>
          {expandedSections.has("collections") ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        <AnimatePresence>
          {expandedSections.has("collections") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 overflow-hidden"
            >
              {collections.map((collection) => (
                <label
                  key={collection.id}
                  className="flex items-center space-x-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={
                      filters.collections?.includes(collection.id) || false
                    }
                    onChange={() =>
                      toggleArrayFilter("collections", collection.id)
                    }
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                    {collection.name}
                  </span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Special Filters */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900">Especiais</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.isNew || false}
              onChange={(e) =>
                updateFilter("isNew", e.target.checked || undefined)
              }
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
              Novidades
            </span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.destaque || false}
              onChange={(e) =>
                updateFilter("destaque", e.target.checked || undefined)
              }
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
              Em Destaque
            </span>
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      {getActiveFiltersCount() > 0 && (
        <Button onClick={clearFilters} variant="outline" className="w-full">
          Limpar Filtros ({getActiveFiltersCount()})
        </Button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filtros</span>
              </div>
              <div className="flex items-center space-x-2">
                {getActiveFiltersCount() > 0 && (
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-800"
                  >
                    {getActiveFiltersCount()}
                  </Badge>
                )}
                <span className="text-sm text-gray-500">
                  {productCount} {productCount === 1 ? "produto" : "produtos"}
                </span>
              </div>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle>Filtros</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:block">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Filtros</h3>
              {getActiveFiltersCount() > 0 && (
                <Badge
                  variant="secondary"
                  className="bg-blue-100 text-blue-800"
                >
                  {getActiveFiltersCount()}
                </Badge>
              )}
            </div>
            <FilterContent />
          </CardContent>
        </Card>
      </div>

      {/* Active Filters Display */}
      {getActiveFiltersCount() > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 mb-4"
        >
          {filters.categories?.map((categoryId) => {
            const category = categories.find((c) => c.id === categoryId);
            return category ? (
              <Badge
                key={categoryId}
                variant="secondary"
                className="bg-blue-100 text-blue-800 pr-1"
              >
                {category.name}
                <button
                  onClick={() => toggleArrayFilter("categories", categoryId)}
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ) : null;
          })}

          {filters.gender?.map((genderId) => {
            const gender = genderOptions.find((g) => g.id === genderId);
            return gender ? (
              <Badge
                key={genderId}
                variant="secondary"
                className="bg-green-100 text-green-800 pr-1"
              >
                {gender.name}
                <button
                  onClick={() => toggleArrayFilter("gender", genderId)}
                  className="ml-1 hover:bg-green-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ) : null;
          })}

          {filters.collections?.map((collectionId) => {
            const collection = collections.find((c) => c.id === collectionId);
            return collection ? (
              <Badge
                key={collectionId}
                variant="secondary"
                className="bg-purple-100 text-purple-800 pr-1"
              >
                {collection.name}
                <button
                  onClick={() => toggleArrayFilter("collections", collectionId)}
                  className="ml-1 hover:bg-purple-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ) : null;
          })}

          {filters.isNew && (
            <Badge
              variant="secondary"
              className="bg-yellow-100 text-yellow-800 pr-1"
            >
              Novidades
              <button
                onClick={() => updateFilter("isNew", undefined)}
                className="ml-1 hover:bg-yellow-200 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {filters.destaque && (
            <Badge variant="secondary" className="bg-red-100 text-red-800 pr-1">
              Em Destaque
              <button
                onClick={() => updateFilter("destaque", undefined)}
                className="ml-1 hover:bg-red-200 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </motion.div>
      )}
    </>
  );
};

export default ProductFilters;

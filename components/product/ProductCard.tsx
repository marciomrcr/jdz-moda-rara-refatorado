"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { companyInfo } from "@/data";
import type { Product } from "@/types";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";
import React from "react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const handleContactProduct = () => {
    const message = `Olá! Tenho interesse no produto: ${
      product.name
    } - R$ ${product.price.toFixed(2).replace(".", ",")}`;
    const whatsappUrl = `https://wa.me/${
      companyInfo.whatsapp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const discount = product.precoOriginal
    ? Math.round(
        ((product.precoOriginal - product.price) / product.precoOriginal) * 100
      )
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white h-full flex flex-col">
        <div className="relative overflow-hidden">
          {/* Product Image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />

            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
              <motion.button
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart className="w-4 h-4 text-gray-600 hover:text-red-500 transition-colors" />
              </motion.button>
              <motion.button
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Eye className="w-4 h-4 text-gray-600 hover:text-blue-500 transition-colors" />
              </motion.button>
            </div>
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col space-y-2">
            {product.isNew && (
              <Badge className="bg-green-500 hover:bg-green-600 text-white font-medium px-2 py-1">
                Novidade
              </Badge>
            )}
            {product.destaque && (
              <Badge className="bg-red-500 hover:bg-red-600 text-white font-medium px-2 py-1">
                -{discount}%
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="p-4 flex-1 flex flex-col">
          {/* Product Info */}
          <div className="space-y-3 flex-1">
            <div className="min-h-[80px] flex flex-col justify-start">
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="flex items-center space-x-2 min-h-[24px]">
                <span className="text-xs text-gray-500">Cores:</span>
                <div className="flex space-x-1">
                  {product.colors.slice(0, 3).map((color, idx) => (
                    <div
                      key={idx}
                      className="w-4 h-4 rounded-full border-2 border-gray-200 flex-shrink-0"
                      style={{
                        backgroundColor: color.toLowerCase().includes("azul")
                          ? "#3b82f6"
                          : color.toLowerCase().includes("preto")
                          ? "#000000"
                          : color.toLowerCase().includes("branco")
                          ? "#ffffff"
                          : color.toLowerCase().includes("cinza")
                          ? "#6b7280"
                          : color.toLowerCase().includes("bege")
                          ? "#d2b48c"
                          : color.toLowerCase().includes("marrom")
                          ? "#8b4513"
                          : "#94a3b8",
                      }}
                      title={color}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-xs text-gray-400 ml-1">
                      +{product.colors.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="flex items-center space-x-2 min-h-[32px]">
                <span className="text-xs text-gray-500">Tamanhos:</span>
                <div className="flex flex-wrap gap-1">
                  {product.sizes.slice(0, 4).map((size, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 px-2 py-1 rounded flex-shrink-0"
                    >
                      {size}
                    </span>
                  ))}
                  {product.sizes.length > 4 && (
                    <span className="text-xs text-gray-400">
                      +{product.sizes.length - 4}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Price and Action Section - Fixed at bottom */}
          <div className="mt-auto space-y-3 pt-4">
            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-gray-900">
                    R$ {product.price.toFixed(2).replace(".", ",")}
                  </span>
                  {product.precoOriginal && (
                    <span className="text-sm text-gray-500 line-through">
                      R$ {product.precoOriginal.toFixed(2).replace(".", ",")}
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500">ou 12x sem juros</span>
              </div>
            </div>

            {/* Action Button */}
            <Button
              onClick={handleContactProduct}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Entrar em Contato</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProductCard;

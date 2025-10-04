"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { companyInfo } from "@/data";
import { motion } from "framer-motion";
import { Award, Heart, Shield, Star, Truck, Users } from "lucide-react";
import Image from "next/image";

const AboutSection = () => {
  const handleContact = () => {
    const message = `Olá! Gostaria de saber mais sobre a JDZ Moda Rara e os produtos Kativeiro Jeans.`;
    const whatsappUrl = `https://wa.me/${
      companyInfo.whatsapp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const features = [
    {
      icon: Award,
      title: "Qualidade Premium",
      description:
        "Produtos selecionados da marca Kativeiro Jeans com a mais alta qualidade.",
      color: "text-blue-600",
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description:
        "Consultoria especializada para encontrar a peça perfeita para você.",
      color: "text-green-600",
    },
    {
      icon: Heart,
      title: "Paixão pela Moda",
      description:
        "Mais de 5 anos dedicados a trazer o melhor da moda jeans premium.",
      color: "text-red-600",
    },
    {
      icon: Truck,
      title: "Entrega Rápida",
      description:
        "Logística otimizada para que você receba seus produtos rapidamente.",
      color: "text-purple-600",
    },
    {
      icon: Shield,
      title: "Garantia Total",
      description:
        "Produtos originais com garantia da marca e nossa garantia de satisfação.",
      color: "text-indigo-600",
    },
    {
      icon: Star,
      title: "Experiência Única",
      description:
        "Cada cliente é especial e merece uma experiência de compra excepcional.",
      color: "text-yellow-600",
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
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
            <Heart className="w-4 h-4" />
            <span>Nossa História</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Sobre a <span className="text-blue-600">JDZ Moda Rara</span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                Parceira Oficial da{" "}
                <span className="text-blue-600">Kativeiro Jeans</span>
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {companyInfo.description}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900">
                Por que escolher a JDZ Moda Rara?
              </h4>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>
                    Revendedora autorizada com produtos 100% originais
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Variedade exclusiva de modelos e tamanhos</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Atendimento personalizado via WhatsApp</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Preços competitivos e promoções exclusivas</span>
                </li>
              </ul>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleContact}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Fale Conosco
              </Button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=750&fit=crop&q=80"
                alt="JDZ Moda Rara - Nossa loja"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating Stats */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">1000+</div>
                <div className="text-sm text-gray-600">
                  Clientes Satisfeitos
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-6 border"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">5+</div>
                <div className="text-sm text-gray-600">Anos de Experiência</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              O que nos torna <span className="text-blue-600">especiais</span>
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conheça os diferenciais que fazem da JDZ Moda Rara a escolha certa
              para seu guarda-roupa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="border-t-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 h-44">
                  <CardContent className="px-4">
                    <div className="space-y-1">
                      <div
                        className={`inline-flex rounded-xl bg-gray-50 group-hover:bg-gray-100 transition-colors duration-300`}
                      >
                        <feature.icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                          {feature.title}
                        </h4>
                        <p className="text-gray-600 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { companyInfo } from "@/data";
import { motion } from "framer-motion";
import { Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

const ContactSection = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Telefone",
      value: companyInfo.phone,
      description: "Ligue para nós",
      action: () =>
        window.open(`tel:${companyInfo.phone.replace(/\D/g, "")}`, "_self"),
      color: "text-green-600",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: companyInfo.phone,
      description: "Chat direto conosco",
      action: () =>
        window.open(`https://wa.me/${companyInfo.whatsapp}`, "_blank"),
      color: "text-green-500",
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: companyInfo.instagram,
      description: "Siga-nos no Instagram",
      action: () =>
        window.open(
          `https://instagram.com/${companyInfo.instagram.replace("@", "")}`,
          "_blank"
        ),
      color: "text-pink-600",
    },
  ];

  return (
    <section id="contato" className="py-20 bg-white">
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
            <MessageCircle className="w-4 h-4" />
            <span>Entre em Contato</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Vamos <span className="text-blue-600">Conversar?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Estamos aqui para ajudar você a encontrar a peça perfeita. Entre em
            contato conosco através de qualquer um dos canais abaixo.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Methods */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Nossos Canais de Atendimento
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    className="group cursor-pointer"
                    onClick={method.action}
                  >
                    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                      <CardContent className="p-6 text-center">
                        <div className="space-y-4">
                          <div
                            className={`inline-flex p-4 rounded-xl bg-gray-50 group-hover:bg-gray-100 transition-colors duration-300`}
                          >
                            <method.icon
                              className={`w-8 h-8 ${method.color}`}
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 text-lg">
                              {method.title}
                            </h4>
                            <p className="text-sm text-gray-500 mb-2">
                              {method.description}
                            </p>
                            <p className="text-sm font-medium text-gray-700">
                              {method.value}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Business Info */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-lg mb-1">
                          Horário de Atendimento
                        </h4>
                        <p className="text-gray-600">
                          {companyInfo.workingHours}
                        </p>
                      </div>
                    </div>

                    {companyInfo.address && (
                      <div className="flex items-start space-x-4">
                        <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900 text-lg mb-1">
                            Localização
                          </h4>
                          <p className="text-gray-600">{companyInfo.address}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

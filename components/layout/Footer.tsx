"use client";

import { Separator } from "@/components/ui/separator";
import { companyInfo } from "@/data";
import { motion } from "framer-motion";
import { Clock, Heart, Instagram, MapPin, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Produtos", href: "#produtos" },
    { name: "Categorias", href: "#categorias" },
    { name: "Sobre", href: "#sobre" },
    { name: "Galeria", href: "#galeria" },
    { name: "Contato", href: "#contato" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold">
              JDZ <span className="text-blue-400">Moda Rara</span>
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {companyInfo.tagline}
            </p>
            <p className="text-gray-400 text-xs leading-relaxed">
              Revendedora autorizada da marca Kativeiro Jeans, oferecendo
              qualidade e estilo em cada peça.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-blue-400">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-sm"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-blue-400">Contato</h4>
            <div className="space-y-3">
              <motion.a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors duration-300 text-sm"
                whileHover={{ x: 5 }}
              >
                <Phone className="w-4 h-4" />
                <span>{companyInfo.phone}</span>
              </motion.a>

              <motion.a
                href={`https://instagram.com/${companyInfo.instagram.replace(
                  "@",
                  ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors duration-300 text-sm"
                whileHover={{ x: 5 }}
              >
                <Instagram className="w-4 h-4" />
                <span>{companyInfo.instagram}</span>
              </motion.a>
              {companyInfo.address && (
                <div className="flex items-start space-x-3 text-gray-300 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{companyInfo.address}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Business Hours */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-blue-400">Atendimento</h4>
            <div className="flex items-start space-x-3 text-gray-300 text-sm">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{companyInfo.workingHours}</span>
            </div>
            <div className="mt-4">
              <p className="text-xs text-gray-400 leading-relaxed">
                Entre em contato via WhatsApp para mais informações sobre nossos
                produtos e promoções especiais.
              </p>
            </div>
          </motion.div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <motion.p
            className="text-sm text-gray-400 text-center md:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            © {currentYear} JDZ Moda Rara. Todos os direitos reservados.
          </motion.p>

          <motion.div
            className="flex items-center space-x-1 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>para você</span>
          </motion.div>

          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.a
              href={`https://wa.me/${companyInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Phone className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={`https://instagram.com/${companyInfo.instagram.replace(
                "@",
                ""
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Instagram className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { companyInfo } from "@/data";
import { motion } from "framer-motion";
import { Instagram, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home", isRoute: false },
    { name: "Produtos", href: "#collection", isRoute: true },
    { name: "Categorias", href: "#categorias", isRoute: false },
    { name: "Sobre", href: "#sobre", isRoute: false },
    { name: "Galeria", href: "#galeria", isRoute: false },
    { name: "Contato", href: "#contato", isRoute: false },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const router = useRouter();

  const handleNavigation = (item: {
    name: string;
    href: string;
    isRoute: boolean;
  }) => {
    if (item.isRoute) {
      router.push(item.href);
    } else {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full overflow-x-hidden ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 py-4 max-w-full">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              href="/"
              onClick={() =>
                handleNavigation({
                  name: "Home",
                  href: "#home",
                  isRoute: false,
                })
              }
            >
              <h1
                className={`text-2xl font-bold transition-colors duration-300 ${
                  isScrolled ? "text-gray-900" : "text-gray-100"
                }`}
              >
                JDZ <span className="text-blue-600">Moda Rara</span>
              </h1>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => handleNavigation(item)}
                className={`font-medium transition-colors duration-300 hover:text-blue-600 ${
                  isScrolled ? "text-gray-700" : "text-blue-600"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.button>
            ))}
          </nav>

          {/* Contact Info - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.a
              href={`https://wa.me/${companyInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 text-sm transition-colors duration-300 hover:text-blue-600 ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
              whileHover={{ scale: 1.05 }}
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>{companyInfo.phone}</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className={`lg:hidden h-8 w-8 p-0 flex items-center justify-center ${
                  isScrolled
                    ? "text-blue-600 hover:bg-gray-100"
                    : "text-white hover:bg-white/20"
                }`}
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 max-w-[85vw] pt-5 pl-4 bg-white/20 backdrop-blur-sm [&>button]:hidden pr-3"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Logo */}
                <div className="flex items-center justify-between pb-6 border-b">
                  <h2 className="text-2xl font-bold text-white ">
                    JDZ <span className="text-yellow-300">Moda Rara</span>
                  </h2>
                  <Button
                    variant="ghost"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="h-8 w-8 p-0 flex items-center justify-center text-white hover:bg-white/20"
                  >
                    <X className="size-5" />
                  </Button>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex flex-col space-y-4 py-6 flex-1">
                  {navItems.map((item) => (
                    <motion.button
                      key={item.name}
                      onClick={() => handleNavigation(item)}
                      className="text-left text-lg font-medium text-gray-100 hover:text-blue-600 transition-colors duration-300 py-2"
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.name}
                    </motion.button>
                  ))}
                </nav>

                {/* Mobile Contact */}
                <div className="border-t pt-6 space-y-4">
                  <motion.a
                    href={`https://wa.me/${companyInfo.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{companyInfo.phone}</span>
                  </motion.a>
                  <motion.a
                    href={`https://instagram.com/${companyInfo.instagram.replace(
                      "@",
                      ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <Instagram className="w-5 h-5" />
                    <span>{companyInfo.instagram}</span>
                  </motion.a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutSection from "@/components/sections/AboutSection";
import Categories from "@/components/sections/Categories";
import ContactSection from "@/components/sections/ContactSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Gallery from "@/components/sections/Gallery";
import HeroSection from "@/components/sections/HeroSection";
import ProductsPage from "@/components/sections/ProductsPage";

export default function Home() {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden">
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <Categories />
      <AboutSection />
      <ProductsPage />
      <Gallery />
      <ContactSection />
      <Footer />
    </main>
  );
}

import {
  Category,
  Collection,
  CompanyInfo,
  GalleryItem,
  Product,
  ProductFilter,
} from "@/types";

// Informações da empresa
export const companyInfo: CompanyInfo = {
  name: "JDZ Moda Rara",
  tagline: "Estilo e Qualidade em Cada Peça",
  description:
    "A JDZ Moda Rara é uma revendedora autorizada da marca Kativeiro Jeans, trazendo o que há de melhor em moda jeans com qualidade premium e estilo único. Nossa missão é oferecer peças que combinam conforto, durabilidade e tendências atuais para você expressar sua personalidade através da moda.",
  phone: "(91) 99318-1008 ",
  whatsapp: "5591993181008",

  instagram: "@jdzmodarara/",

  workingHours: "Segunda a Sexta: 9h às 18h | Sábado: 9h às 12h",
};

// Categorias de produtos com subcategorias
export const categories: Category[] = [
  {
    id: "bones",
    name: "Bonés",
    slug: "bones",
    description: "Bonés estilosos para completar seu look",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&h=600&fit=crop",
    subcategories: [
      { id: "bones-snapback", name: "Snapback", slug: "snapback" },
      { id: "bones-trucker", name: "Trucker", slug: "trucker" },
      { id: "bones-baseball", name: "Baseball", slug: "baseball" },
    ],
  },
  {
    id: "calcas",
    name: "Calças",
    slug: "calcas",
    description: "Calças jeans premium com diversas modelagens",
    image:
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500&h=600&fit=crop",
    subcategories: [
      { id: "calcas-skinny", name: "Skinny", slug: "skinny" },
      { id: "calcas-wide-leg", name: "Wide Leg", slug: "wide-leg" },
      { id: "calcas-flare", name: "Flare", slug: "flare" },
      { id: "calcas-straight", name: "Straight", slug: "straight" },
      { id: "calcas-mom", name: "Mom Jeans", slug: "mom-jeans" },
    ],
  },
  {
    id: "bermudas",
    name: "Bermudas",
    slug: "bermudas",
    description: "Bermudas jeans para todas as ocasiões",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop",
    subcategories: [
      { id: "bermudas-destroyed", name: "Destroyed", slug: "destroyed" },
      { id: "bermudas-lisa", name: "Lisa", slug: "lisa" },
      { id: "bermudas-cargo", name: "Cargo", slug: "cargo" },
    ],
  },
  {
    id: "camisetas",
    name: "Camisetas",
    slug: "camisetas",
    description: "Camisetas básicas e estampadas",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",
    subcategories: [
      { id: "camisetas-basicas", name: "Básicas", slug: "basicas" },
      { id: "camisetas-estampadas", name: "Estampadas", slug: "estampadas" },
      { id: "camisetas-oversized", name: "Oversized", slug: "oversized" },
    ],
  },
  {
    id: "jaquetas",
    name: "Jaquetas",
    slug: "jaquetas",
    description: "Jaquetas jeans para looks versáteis",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    subcategories: [
      { id: "jaquetas-classicas", name: "Clássicas", slug: "classicas" },
      { id: "jaquetas-oversized", name: "Oversized", slug: "oversized" },
      { id: "jaquetas-cropped", name: "Cropped", slug: "cropped" },
    ],
  },
  {
    id: "acessorios",
    name: "Acessórios",
    slug: "acessorios",
    description: "Acessórios para completar seu estilo",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop",
    subcategories: [
      { id: "cintos", name: "Cintos", slug: "cintos" },
      { id: "bolsas", name: "Bolsas", slug: "bolsas" },
      { id: "carteiras", name: "Carteiras", slug: "carteiras" },
    ],
  },
];

// Coleções
export const collections: Collection[] = [
  {
    id: "nova-primavera",
    name: "Nova Primavera",
    slug: "nova-primavera",
    description: "Coleção primavera/verão com as últimas tendências",
  },
  {
    id: "classicos",
    name: "Clássicos",
    slug: "classicos",
    description: "Peças atemporais que nunca saem de moda",
  },
  {
    id: "limited-edition",
    name: "Edição Limitada",
    slug: "limited-edition",
    description: "Peças exclusivas em quantidade limitada",
  },
];

// Produtos em destaque
export const featuredProducts: Product[] = [
  {
    id: "1",
    name: "Calça Jeans Skinny Premium",
    price: 189.9,
    precoOriginal: 229.9,
    image:
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500&h=600&fit=crop",
    category: "calcas",
    subcategory: "calcas-skinny",
    gender: "feminino",
    collection: "classicos",
    description:
      "Calça jeans skinny de alta qualidade, modelagem perfeita que valoriza o corpo feminino. Tecido premium com elastano para maior conforto.",
    isNew: false,
    destaque: true,
    sizes: ["36", "38", "40", "42", "44"],
    colors: ["Azul Escuro", "Azul Claro", "Preto"],
    slug: "calca-jeans-skinny-premium",
  },
  {
    id: "2",
    name: "Bermuda Jeans Destroyed",
    price: 129.9,
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop",
    category: "bermudas",
    subcategory: "bermudas-destroyed",
    gender: "feminino",
    collection: "nova-primavera",
    description:
      "Bermuda jeans com detalhes destroyed, perfeita para looks casuais e descontraídos no verão.",
    isNew: true,
    destaque: true,
    sizes: ["36", "38", "40", "42"],
    colors: ["Azul Médio", "Azul Claro"],
    slug: "bermuda-jeans-destroyed",
  },
  {
    id: "3",
    name: "Camiseta Basic Essential",
    price: 59.9,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",
    category: "camisetas",
    subcategory: "camisetas-basicas",
    gender: "unissex",
    collection: "classicos",
    description:
      "Camiseta básica de algodão 100%, corte reto, ideal para compor looks casuais e sofisticados.",
    isNew: false,
    destaque: false,
    sizes: ["P", "M", "G", "GG"],
    colors: ["Branco", "Preto", "Cinza", "Bege"],
    slug: "camiseta-basic-essential",
  },
  {
    id: "4",
    name: "Calça Jeans Wide Leg Vintage",
    price: 199.9,
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop",
    category: "calcas",
    subcategory: "calcas-wide-leg",
    gender: "feminino",
    collection: "nova-primavera",
    description:
      "Calça jeans com modelagem wide leg, inspirada nos anos 70, perfeita para quem busca um look retrô e elegante.",
    isNew: true,
    destaque: false,
    sizes: ["36", "38", "40", "42", "44"],
    colors: ["Azul Médio", "Azul Escuro"],
    slug: "calca-jeans-wide-leg-vintage",
  },
  {
    id: "5",
    name: "Jaqueta Jeans Oversized",
    price: 249.9,
    precoOriginal: 299.9,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    category: "jaquetas",
    subcategory: "jaquetas-oversized",
    gender: "unissex",
    collection: "limited-edition",
    description:
      "Jaqueta jeans com modelagem oversized, versátil para criar layers e looks modernos em qualquer estação.",
    isNew: false,
    destaque: true,
    sizes: ["P", "M", "G", "GG"],
    colors: ["Azul Médio", "Azul Escuro", "Preto"],
    slug: "jaqueta-jeans-oversized",
  },
  {
    id: "6",
    name: "Cinto de Couro Premium",
    price: 89.9,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop",
    category: "acessorios",
    subcategory: "cintos",
    gender: "unissex",
    collection: "classicos",
    description:
      "Cinto de couro legítimo com fivela metálica, acabamento premium que complementa qualquer look jeans.",
    isNew: false,
    destaque: false,
    sizes: ["P", "M", "G"],
    colors: ["Marrom", "Preto", "Caramelo"],
    slug: "cinto-couro-premium",
  },
  {
    id: "7",
    name: "Boné Snapback Premium",
    price: 79.9,
    precoOriginal: 99.9,
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&h=600&fit=crop",
    category: "bones",
    subcategory: "bones-snapback",
    gender: "unissex",
    collection: "nova-primavera",
    description:
      "Boné snapback com design moderno e ajuste perfeito, ideal para complementar looks casuais.",
    isNew: false,
    destaque: true,
    sizes: ["Único"],
    colors: ["Preto", "Branco", "Azul"],
    slug: "bone-snapback-premium",
  },
  {
    id: "8",
    name: "Calça Jeans Masculina Straight",
    price: 169.9,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop",
    category: "calcas",
    subcategory: "calcas-straight",
    gender: "masculino",
    collection: "classicos",
    description:
      "Calça jeans masculina com modelagem straight clássica, confortável e versátil para o dia a dia.",
    isNew: false,
    destaque: false,
    sizes: ["38", "40", "42", "44", "46"],
    colors: ["Azul Escuro", "Preto"],
    slug: "calca-jeans-masculina-straight",
  },
];

// Galeria de looks
export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
    alt: "Look casual com calça jeans e camiseta",
    products: ["1", "3"],
    title: "Look Casual Chic",
  },
  {
    id: "2",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop",
    alt: "Look verão com bermuda jeans",
    products: ["2", "3"],
    title: "Verão Descontraído",
  },
  {
    id: "3",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
    alt: "Look retrô com calça flare",
    products: ["4", "3", "6"],
    title: "Vintage Moderno",
  },
  {
    id: "4",
    image:
      "https://images.unsplash.com/photo-1506629905607-b5f3bb5ad56e?w=600&h=800&fit=crop",
    alt: "Look urbano com jaqueta jeans",
    products: ["5", "1", "3"],
    title: "Urbano & Cool",
  },
];

// Função para buscar produtos por categoria
export const getProductsByCategory = (categoryId: string): Product[] => {
  return featuredProducts.filter((product) => product.category === categoryId);
};

// Função para buscar produto por slug
export const getProductBySlug = (slug: string): Product | undefined => {
  return featuredProducts.find((product) => product.slug === slug);
};

// Função para buscar produtos em promoção
export const getPromotionProducts = (): Product[] => {
  return featuredProducts.filter((product) => product.destaque);
};

// Função para buscar produtos novos
export const getNewProducts = (): Product[] => {
  return featuredProducts.filter((product) => product.isNew);
};

// Função para filtrar produtos
export const filterProducts = (
  products: Product[],
  filters: ProductFilter
): Product[] => {
  return products.filter((product) => {
    // Filtro por categoria
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(product.category)) {
        return false;
      }
    }

    // Filtro por gênero
    if (filters.gender && filters.gender.length > 0) {
      if (!filters.gender.includes(product.gender)) {
        return false;
      }
    }

    // Filtro por coleção
    if (filters.collections && filters.collections.length > 0) {
      if (
        !product.collection ||
        !filters.collections.includes(product.collection)
      ) {
        return false;
      }
    }

    // Filtro por faixa de preço
    if (filters.priceRange) {
      if (
        product.price < filters.priceRange.min ||
        product.price > filters.priceRange.max
      ) {
        return false;
      }
    }

    // Filtro por novidades
    if (filters.isNew !== undefined) {
      if (product.isNew !== filters.isNew) {
        return false;
      }
    }

    // Filtro por destaque
    if (filters.destaque !== undefined) {
      if (product.destaque !== filters.destaque) {
        return false;
      }
    }

    return true;
  });
};

// Função para obter todas as cores disponíveis
export const getAllColors = (): string[] => {
  const colors = new Set<string>();
  featuredProducts.forEach((product) => {
    if (product.colors) {
      product.colors.forEach((color) => colors.add(color));
    }
  });
  return Array.from(colors);
};

// Função para obter todos os tamanhos disponíveis
export const getAllSizes = (): string[] => {
  const sizes = new Set<string>();
  featuredProducts.forEach((product) => {
    if (product.sizes) {
      product.sizes.forEach((size) => sizes.add(size));
    }
  });
  return Array.from(sizes).sort();
};

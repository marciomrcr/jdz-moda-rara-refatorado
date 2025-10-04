import { z } from "zod";

// Schema de validação para Produto
export const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Nome é obrigatório"),
  price: z.number().positive("Preço deve ser positivo"),
  precoOriginal: z.number().positive().optional(),
  image: z.string().url("URL da imagem inválida"),
  category: z.string(),
  subcategory: z.string().optional(),
  gender: z.enum(["feminino", "masculino", "unissex"]),
  collection: z.string().optional(),
  description: z
    .string()
    .min(10, "Descrição deve ter pelo menos 10 caracteres"),
  isNew: z.boolean().default(false),
  destaque: z.boolean().default(false),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  slug: z.string(),
});

// Schema de validação para Categoria
export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  image: z.string().url(),
  subcategories: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        slug: z.string(),
      })
    )
    .optional(),
});

// Schema para Filtros
export const FilterSchema = z.object({
  categories: z.array(z.string()).optional(),
  gender: z.array(z.string()).optional(),
  collections: z.array(z.string()).optional(),
  priceRange: z
    .object({
      min: z.number(),
      max: z.number(),
    })
    .optional(),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  isNew: z.boolean().optional(),
  destaque: z.boolean().optional(),
});

// Schema de validação para Contato
export const ContactFormSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

// Tipos TypeScript inferidos dos schemas
export type Product = z.infer<typeof ProductSchema>;
export type Category = z.infer<typeof CategorySchema>;
export type ContactForm = z.infer<typeof ContactFormSchema>;
export type ProductFilter = z.infer<typeof FilterSchema>;

// Tipos para subcategorias
export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

// Tipos para coleções
export interface Collection {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

// Tipos para navegação
export interface NavItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

// Tipo para informações da empresa
export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;

  instagram: string;
  address?: string;
  workingHours: string;
}

// Tipo para depoimentos/testimoniais
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating: number;
}

// Tipo para looks da galeria
export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  products: string[]; // IDs dos produtos relacionados
  title?: string;
}

Prompt para Criação da Landing Page JDZ Moda Rara
Crie uma landing page moderna e responsiva (mobile first) para a loja "JDZ Moda Rara", uma revendedora de produtos da marca Kativeiro Jeans.
Requisitos Técnicos

Framework: Next.js (App Router) com TypeScript
Estilização: Tailwind CSS
Componentes: shadcn/ui
Imagens: Componente next/image otimizado
Arquitetura: Componentes separados para cada seção
Crie um repositório central para todos os produtos e textos da aplicação

Estrutura da Landing Page

1. Header/Navbar

Logo "JDZ Moda Rara"
Menu de navegação responsivo (hamburger no mobile)
Links: Home, Produtos, Sobre, Contato
Sticky no scroll
Efeito de transição suave

2. Hero Section

Banner principal fullscreen/hero
Título impactante: "JDZ Moda Rara - Estilo e Qualidade"
Subtítulo destacando a parceria com Kativeiro Jeans
CTA button para "Ver Coleção"
Background com imagem de alta qualidade
Overlay gradiente para legibilidade

3. Seção de Produtos em Destaque

Grid responsivo de produtos (1 col mobile, 2-3 cols tablet, 4 cols desktop)
Cards de produto com:

Imagem otimizada (next/image)
Nome do produto
Preço
Badge "Novidade" ou "Promoção" (opcional)
Hover effect elegante
Botão "Ver Detalhes" ou "Entrar em Contato"

4. Categorias

Seção mostrando categorias principais:

Calças Jeans
Bermudas
Camisetas
Acessórios

Cards com imagem e nome da categoria
Navegação para filtrar produtos

5. Sobre a Marca

Texto sobre a JDZ Moda Rara
História da parceria com Kativeiro Jeans
Diferenciais (qualidade, atendimento, variedade)
Imagem institucional

6. Galeria de Looks

Carrossel ou grid de fotos inspiracionais
Produtos em uso/composições
Design visual atraente

7. Contato/CTA Final

Informações de contato:

WhatsApp
Instagram
Email
Endereço (se aplicável)

Formulário simples de contato (nome, email, mensagem)
Mapa de localização (opcional)
Horário de atendimento

8. Footer

Links rápidos
Redes sociais
Informações da empresa
Copyright

Design e Estilo
Inspiração: Use a estética da página https://vesti.co/kativeirojeans/ como referência

Paleta de cores: Tons modernos, provavelmente com azul denim, preto, branco e acentos
Tipografia: Fontes modernas e legíveis (sans-serif)
Espaçamento: Generoso, clean e organizado
Animações: Suaves (fade-in, slide-in) usando Tailwind ou Framer Motion
Imagens: Alta qualidade, otimizadas, com lazy loading

Componentes a Criar
Organize em pastas separadas:
/components
/layout - Header.tsx - Footer.tsx
/sections - HeroSection.tsx - FeaturedProducts.tsx - Categories.tsx - AboutSection.tsx - Gallery.tsx - ContactSection.tsx
/ui (shadcn) - button.tsx - card.tsx - input.tsx - etc.
/product - ProductCard.tsx - ProductGrid.tsx
Funcionalidades

✅ Totalmente responsivo (mobile first)
✅ Navegação suave entre seções
✅ Otimização de imagens automática
✅ SEO otimizado (meta tags, títulos)
✅ Acessibilidade (ARIA labels, navegação por teclado)
✅ Performance (lazy loading, code splitting)
❌ Sem sistema de pagamento (apenas exposição)
✅ Links para WhatsApp para contato sobre produtos

Dados dos Produtos (Mockup)
Crie um array de produtos mockados com:

id
nome
preço
imagem (use placeholder ou URLs de exemplo)
categoria
descrição breve
isNew (boolean)
destaque (boolean)

Observações Importantes

TypeScript: Use tipos/interfaces para todos os componentes e dados
Responsividade: Teste breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
Performance: Implemente lazy loading para imagens e seções below the fold
Acessibilidade: Garanta contraste adequado e navegação por teclado
SEO: Inclua metadata adequada no layout principal

Exemplo de Estrutura de Página
typescriptexport default function Home() {
return (

<main>
<Header />
<HeroSection />
<FeaturedProducts />
<Categories />
<AboutSection />
<Gallery />
<ContactSection />
<Footer />
</main>
)
}

Nota: Gere código limpo, bem comentado e seguindo as melhores práticas do Next.js 15+ e React. Use Tailwind de forma eficiente e crie um design moderno e atraente que reflita a qualidade da marca Kativeiro Jeans.

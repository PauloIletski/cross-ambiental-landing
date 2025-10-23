# Green Vibe Showcase - Next.js

Um projeto Next.js moderno para showcase de soluções ambientais sustentáveis, otimizado para deploy na Vercel.

## 🚀 Tecnologias

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones
- **React Query** - Gerenciamento de estado
- **React Hook Form** - Formulários
- **Zod** - Validação de schemas

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start
```

## 🌐 Deploy na Vercel

Este projeto está configurado para deploy automático na Vercel:

1. Conecte seu repositório GitHub à Vercel
2. O deploy será automático a cada push
3. O projeto usa o App Router do Next.js 15
4. Configurações otimizadas no `vercel.json`

## 📁 Estrutura do Projeto

```
├── app/                    # App Router do Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   ├── providers.tsx      # Providers (React Query, etc.)
│   └── globals.css        # Estilos globais
├── src/
│   ├── components/        # Componentes React
│   ├── lib/              # Utilitários
│   └── hooks/            # Custom hooks
├── public/               # Arquivos estáticos
└── components.json       # Configuração shadcn/ui
```

## 🎨 Componentes

- **Navbar** - Navegação principal
- **Hero** - Seção principal com CTA
- **Services** - Grid de serviços
- **Mission** - Missão da empresa
- **Impact** - Impacto ambiental
- **Clients** - Clientes/parceiros
- **Footer** - Rodapé

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` se necessário:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

### Tailwind CSS

O projeto usa Tailwind CSS com configuração personalizada em `tailwind.config.ts`.

### TypeScript

Configuração otimizada para Next.js 15 com paths absolutos configurados.

## 📱 Responsividade

O projeto é totalmente responsivo e otimizado para:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## 🚀 Performance

- **Next.js Image Optimization** - Imagens otimizadas automaticamente
- **App Router** - Roteamento moderno e performático
- **Static Generation** - Páginas estáticas quando possível
- **Bundle Optimization** - Código otimizado para produção

## 📄 Licença

Este projeto é privado e proprietário.
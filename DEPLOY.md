# 🚀 Deploy na Vercel

Este projeto foi migrado para Next.js 15 e está otimizado para deploy na Vercel.

## 📋 Pré-requisitos

- Conta na [Vercel](https://vercel.com)
- Repositório no GitHub
- Node.js 18+ instalado localmente

## 🔧 Passos para Deploy

### 1. Preparar o Projeto

```bash
# Instalar dependências
npm install

# Testar build localmente
npm run build

# Testar em produção localmente
npm start
```

### 2. Conectar à Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Conecte seu repositório GitHub
4. Selecione o repositório `green-vibe-showcase`

### 3. Configurações de Deploy

A Vercel detectará automaticamente que é um projeto Next.js. As configurações recomendadas são:

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 4. Variáveis de Ambiente (se necessário)

Se o projeto usar variáveis de ambiente, adicione-as no painel da Vercel:

1. Vá para Project Settings
2. Clique em "Environment Variables"
3. Adicione as variáveis necessárias

### 5. Deploy Automático

Após a configuração inicial:
- Cada push para a branch `main` fará deploy automático
- Pull requests geram preview deployments
- O domínio será `seu-projeto.vercel.app`

## 🎯 Otimizações Incluídas

### Next.js 15
- App Router para melhor performance
- Server Components por padrão
- Otimização automática de imagens

### Vercel
- Edge Functions quando necessário
- CDN global para assets estáticos
- Analytics integrado
- Preview deployments para PRs

### Performance
- Imagens otimizadas com `next/image`
- Bundle splitting automático
- Lazy loading de componentes
- CSS otimizado

## 📊 Monitoramento

Após o deploy, você pode monitorar:
- Performance no dashboard da Vercel
- Analytics de uso
- Logs de erro
- Métricas de Core Web Vitals

## 🔄 Atualizações

Para atualizar o projeto:
1. Faça as alterações no código
2. Commit e push para o GitHub
3. A Vercel fará deploy automático
4. Verifique o status no dashboard

## 🆘 Troubleshooting

### Build Falha
- Verifique se todas as dependências estão no `package.json`
- Confirme se não há erros de TypeScript
- Teste o build localmente primeiro

### Imagens Não Carregam
- Verifique se as imagens estão na pasta `public/`
- Use caminhos absolutos começando com `/`
- Confirme se o `next.config.js` permite o domínio das imagens

### Erro de Roteamento
- Verifique se está usando o App Router corretamente
- Confirme se os arquivos estão em `app/` e não em `pages/`
- Verifique se os componentes são Server Components quando possível

## 📞 Suporte

Para problemas específicos:
- [Documentação Next.js](https://nextjs.org/docs)
- [Documentação Vercel](https://vercel.com/docs)
- [Next.js no GitHub](https://github.com/vercel/next.js)

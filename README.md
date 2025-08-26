# D2W Landing - Samsung/Origin

Landing page profissional para D2W (Racks & Gabinetes) com design Samsung e gestos Origin.

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Lucide React** (ícones)
- **PostCSS** + **Autoprefixer**

## 📁 Estrutura do Projeto

```
d2w-landing/
├── public/
├── src/
│   ├── D2WLanding.tsx    # Componente principal (single-file)
│   ├── main.tsx          # Entry point
│   └── index.css         # Tailwind imports + CSS base
├── index.html            # HTML template
├── package.json          # Dependências
├── tailwind.config.js    # Configuração Tailwind
├── postcss.config.js     # PostCSS config
├── vite.config.ts        # Vite config
└── tsconfig.json         # TypeScript config
```

## 🎨 Características

### Design System
- **Paleta Samsung**: Slate colors com tons profissionais
- **Gestos Origin**: Hover effects, lift animations, shadows
- **UI Primitivas**: Componentes próprios (sem shadcn)

### Seções da Landing
- ✅ **Header** com navegação sticky
- ✅ **Hero** com grid pattern e CTA
- ✅ **Product Tabs** (Datacenter, Outdoor, Redes)
- ✅ **Configurator Promo** com preview de aplicações
- ✅ **Proof Section** com métricas e certificações
- ✅ **Downloads Hub** com busca de arquivos
- ✅ **Featured Products** (W38, W60)
- ✅ **Use Cases** por segmento
- ✅ **Compare Section** (W38 vs W60)
- ✅ **Distributors CTA** com mapa placeholder
- ✅ **Blog Teasers** para conteúdo técnico
- ✅ **Footer** com contatos e links

### Funcionalidades Interativas
- 🔧 **Configurador de Produtos** (5 passos)
  - Aplicação → Dimensões → Portas → Ventilação/IP → Resumo
  - Geração de link compartilhável
  - Integração WhatsApp, e-mail e API
- 📄 **Gated PDF Downloads** com formulário de lead
- 📱 **Mobile Menu** responsivo
- 📌 **Sticky CTA** no mobile
- 🧪 **Dev Test Panel** (adicione `?test=1` na URL)

## 🛠️ Comandos

### Desenvolvimento
```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev
# Abre em http://localhost:5173

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

### Testes Runtime
Acesse `http://localhost:5173/?test=1` para ver o painel de testes que valida:
- Existência de seções (#hero, #tabs, #downloads, etc.)
- Sticky CTA mobile
- Suporte a clipboard
- Formato de URLs (mailto, WhatsApp)

## 📋 Critérios de Aceite

- [x] Página abre sem erros de build/JSX
- [x] Navbar, Hero, Tabs, Downloads, Produtos, Casos, Comparativo, Distribuidores e Blog visíveis
- [x] Dialog "Configurar" e "Baixar PDF" funcionam
- [x] Botão fixo "Configurar" aparece no mobile
- [x] Painel de testes mostra tudo "true"
- [x] Responsivo (mobile-first)
- [x] Performance otimizada (Vite + Tailwind)

## 🎯 Configurador de Produtos

O configurador permite aos usuários:

1. **Escolher aplicação**: Datacenter, Outdoor, Redes, Industrial
2. **Definir dimensões**: Altura (22U-48U), Largura (600/800mm), Profundidade (800/1000/1200mm)
3. **Selecionar portas**: Vidro, Perfurada, Sólida
4. **Configurar ventilação**: Passiva/Forçada + Grau IP
5. **Gerar resumo**: Link compartilhável + opções de envio

### Integrações
- **WhatsApp**: Link direto com resumo da configuração
- **E-mail**: Mailto com subject e body preenchidos
- **API**: Mock endpoint para sistemas internos

## 🚀 Deploy

O projeto está pronto para deploy em:
- **Vercel** (recomendado para Vite)
- **Netlify** 
- **GitHub Pages**
- **Servidor próprio**

### Build
```bash
npm run build
# Arquivos gerados em ./dist/
```

## 📱 Responsividade

- **Mobile-first**: Design otimizado para mobile
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Sticky CTA**: Botão fixo no mobile para conversão
- **Touch-friendly**: Botões e áreas de toque adequadas

## 🎨 Customização

### Cores (Tailwind)
```css
/* Principais */
bg-slate-50     /* Background geral */
bg-slate-900    /* Primário (botões, header) */
bg-white        /* Cards e elementos */
border-slate-200 /* Bordas sutis */
```

### Animações (Origin)
```css
/* Hover lift */
hover:-translate-y-0.5

/* Shadows */
shadow-[0_1px_0_rgba(0,0,0,0.06)]
hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.35)]

/* Underline effect */
after:w-0 hover:after:w-full
```

## 📞 Suporte

Para dúvidas sobre implementação ou customização, consulte:
- Documentação do Vite: https://vitejs.dev/
- Documentação do Tailwind: https://tailwindcss.com/
- Lucide Icons: https://lucide.dev/

---

**Desenvolvido com ❤️ usando React + TypeScript + Tailwind CSS**

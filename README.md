# SF CYBER Landing Page

Landing page estática para GitHub Pages: HTML5 semântico + Tailwind CSS (CDN) + JavaScript Vanilla + ícones Lucide.

## Arquivos

- `index.html` — estrutura, conteúdo, Tailwind CDN, configuração de tema e meta tags SEO/Open Graph
- `style.css` — apenas efeitos customizados (neon glow, circuitos, bordas em gradiente e animações)
- `script.js` — menu mobile, scroll suave, animações de entrada e ícones Lucide
- `favicon.ico` + `assets/favicon.png`, `assets/favicon-32x32.png`, `assets/favicon.svg`, `assets/apple-touch-icon.png` — ícone da aba em vários formatos/tamanhos
- `assets/og-preview.svg` — imagem de preview para compartilhamento (1200×630)

## Antes de publicar

1. **WhatsApp:** os CTAs e o botão flutuante usam `https://wa.me/5562984498565` com mensagem pré-preenchida. Para alterar, edite os links em `index.html`.
2. **SEO:** `canonical`, `og:url` e `og:image` apontam para `https://iai.projetosdisruptivos.com.br/`. O arquivo `CNAME` na raiz configura esse subdomínio no GitHub Pages.
3. **Preview:** se quiser, troque `assets/og-preview.svg` por uma imagem JPG/PNG 1200×630 e atualize `og:image`, `og:image:type`, `og:image:width/height` e `twitter:image`. Use URL absoluta para máxima compatibilidade com WhatsApp e redes sociais.

## Publicar no GitHub Pages

1. Repositório criado: `sandronsk1977-creator/sandroai` (arquivos na raiz).
2. GitHub Pages habilitado no branch principal, pasta `/root`, com `CNAME` para `iai.projetosdisruptivos.com.br`.
3. Acesse `https://iai.projetosdisruptivos.com.br/` (requer registro DNS do tipo CNAME apontando para `sandronsk1977-creator.github.io`).

> Observação: o CDN do Tailwind (`cdn.tailwindcss.com`) é o indicado para protótipos e páginas estáticas simples. Para um projeto maior, compile o Tailwind localmente via CLI/PostCSS.

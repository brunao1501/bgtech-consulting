# BGTech Consulting

Site oficial da **BGTech Consulting** — sites profissionais, sistemas sob medida, automações com IA, consultoria em tecnologia e suporte.

Feito em **Next.js** (App Router) e publicado na Vercel.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/app/` | Páginas: `/`, `/solucoes/`, `/modelos/` (Experimente), `/clientes/`, `/sobre/`, `/contato/`, além de `sitemap.xml` e `robots.txt` |
| `src/app/globals.css` | Visual do site (estilo "Noite Editorial") |
| `src/components/` | Partes reaproveitadas: menu (`SubHead`), rodapé, cortina de transição, ícone do WhatsApp |
| `src/content/` | Conteúdo de cada página (HTML da versão anterior, a ser convertido aos poucos em componentes) |
| `src/lib/` | Animações e interações: carrossel 3D, conversa de demonstração, filtro de modelos, agendamento e assistente simulados, formulário de contato |
| `public/modelos/` | Os seis sites modelo (estáticos), em `/modelos/<segmento>/` |

Endereços antigos continuam funcionando: `/#contato` vai para `/contato/`, e `/dentista/` vai para `/modelos/dentista/` (ver `next.config.ts`).

## Executar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Publicação

A Vercel publica a branch `main` automaticamente. O Vercel Web Analytics já está ativado (componente `<Analytics />` em `src/app/layout.tsx`).

## Contato

- WhatsApp: (11) 92019-3443
- Instagram: [@bgtech.consulting](https://www.instagram.com/bgtech.consulting/)
- E-mail: bgtechenterprise@gmail.com

> Os nomes e marcas apresentados nos modelos de sites são demonstrativos.

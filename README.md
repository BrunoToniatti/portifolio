# Toniatti Software

Site institucional da **Toniatti Software**: sites profissionais, sistemas de gestão, CRM, ERP, CRO & SEO e consultoria, com **inteligência artificial implementada onde o cliente escolher**.

## Destaques

- **Configurador de IA**: o visitante escolhe áreas do negócio (atendimento, vendas, financeiro, estoque, marketing, gestão), monta uma combinação de recursos de IA e envia junto com o pedido de proposta.
- **Tema escuro e claro**: respeita a preferência do sistema, lembra a escolha do visitante e não pisca no carregamento.
- **Animações**: fundo de rede neural em canvas, console de IA animado, revelação ao rolar, brilho que segue o cursor e marquee de tecnologias. Tudo respeita `prefers-reduced-motion`.
- **Responsivo**, do celular ao desktop, com menu mobile dedicado.
- **Pronto para GA4 e CRO**: todos os eventos relevantes já são enviados ao `window.dataLayer`, sem dados pessoais. Ver [docs/DATALAYER.md](docs/DATALAYER.md).
- **Contato via WhatsApp**: o formulário valida os campos e abre o WhatsApp com a mensagem pronta. Nada é armazenado no site.

## Stack

Angular 17 (componentes standalone, signals e o novo control flow), TypeScript e SCSS, sem bibliotecas de UI.

## Estrutura

```
src/app/
├── core/
│   ├── analytics/     # dataLayer: serviço, catálogo de eventos e diretivas de rastreamento
│   ├── content/       # TODO o conteúdo do site (textos, serviços, IA, projetos, FAQ)
│   ├── lead/          # interesse do visitante (serviço + módulos de IA) para o formulário
│   ├── navigation/    # seção ativa e rolagem suave
│   └── theme/         # tema claro/escuro
├── layout/            # header, footer e botão flutuante de WhatsApp
├── pages/home/        # composição da página
├── sections/          # hero, ai-builder, services, process, projects, faq, contact
└── shared/            # ícones, logo e diretivas de animação (reveal, spotlight)
```

Para mudar textos, serviços, módulos de IA, projetos ou perguntas, edite só `src/app/core/content/site-content.ts`.
As cores dos dois temas ficam no topo de `src/styles.scss`.

## Rodando o projeto

```bash
npm install
```

```bash
npm start
```

Acesse `http://localhost:4200/`. Em desenvolvimento, cada evento do dataLayer aparece no console do navegador.

```bash
npm run build
```

O build de produção fica em `dist/port_front/browser`.

```bash
npm test
```

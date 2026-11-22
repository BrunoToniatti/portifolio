# Toniatti Software

Site institucional da **Toniatti Software**: desenvolvimento de sites profissionais, sistemas de gestão, CRM, ERP, CRO & SEO e consultoria. A inteligência artificial aparece como **ferramenta de apoio**, em automações como chat de atendimento e relatórios automáticos.

## Destaques

- **Visual de empresa de software**: tema escuro de editor de código, cores sólidas (sem degradês) e marca em texto.
- **Hero com editor de código animado**, que digita o projeto e o "publica" no terminal.
- **Automação com IA**: duas demonstrações animadas (chat automatizado e relatório automático). O visitante pode incluir cada uma no pedido de proposta.
- **Tela de carregamento** em estilo terminal, **rolagem suave** (Lenis) e animações de entrada, parallax e botões magnéticos. Tudo respeita `prefers-reduced-motion`.
- **Tema escuro por padrão**, com opção de tema claro que fica salva para o visitante.
- **Responsivo**, do celular ao desktop, com menu mobile dedicado.
- **Pronto para GA4 e CRO**: todos os eventos relevantes já vão para o `window.dataLayer`, sem dados pessoais. Ver [docs/DATALAYER.md](docs/DATALAYER.md).
- **Contato via WhatsApp**: o formulário valida os campos e abre o WhatsApp com a mensagem pronta. Nada é armazenado no site.

## Stack

Angular 17 (componentes standalone, signals e o novo control flow), TypeScript, SCSS e [Lenis](https://github.com/darkroomengineering/lenis) para a rolagem suave. Sem bibliotecas de UI.

## Estrutura

```
src/app/
├── core/
│   ├── analytics/     # dataLayer: serviço, catálogo de eventos e diretivas de rastreamento
│   ├── content/       # TODO o conteúdo do site (textos, serviços, automações, projetos, FAQ)
│   ├── lead/          # interesse do visitante (serviço + automações) para o formulário
│   ├── navigation/    # seção ativa e rolagem suave (Lenis)
│   └── theme/         # tema claro/escuro
├── layout/            # header, footer e botão flutuante de WhatsApp
├── pages/home/        # composição da página
├── sections/          # hero, services, automation, process, projects, faq, contact
└── shared/            # ícones, logo e diretivas de animação (reveal, parallax, magnetic)
```

Para mudar textos, serviços, automações, projetos ou perguntas, edite só `src/app/core/content/site-content.ts`.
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

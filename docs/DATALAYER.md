# dataLayer: plano de mensuração

O site já envia todos os eventos para `window.dataLayer`, mas **ainda não está conectado ao Google Tag Manager nem ao GA4**.
Os eventos ficam na fila do `dataLayer` e, quando o GTM for instalado, ele passa a lê-los sem nenhuma alteração de código.

## Onde fica o código

| Arquivo | Função |
|---|---|
| `src/index.html` | Inicializa `window.dataLayer = window.dataLayer \|\| []` e tem o local marcado para colar o snippet do GTM |
| `src/app/core/analytics/analytics.events.ts` | Catálogo com os nomes de todos os eventos |
| `src/app/core/analytics/data-layer.service.ts` | Serviço único que faz o `push`, os eventos automáticos e o `scroll_depth` |
| `src/app/core/analytics/track-click.directive.ts` | Diretiva `appTrackClick` para rastrear cliques direto no HTML |
| `src/app/core/analytics/section-view.directive.ts` | Diretiva `appSectionView` que dispara `section_view` (e alimenta o menu ativo) |

Em modo de desenvolvimento (`ng serve`), cada push também aparece no console do navegador como `[dataLayer]`.

## Regras

- Nomes de eventos e parâmetros em `snake_case`, no padrão do GA4.
- **Nenhum dado pessoal** (nome, e-mail, telefone, empresa, mensagem) é enviado. O formulário envia só metadados (serviço escolhido, quantidade de automações com IA marcadas etc.).
- Eventos de visualização de seção são disparados apenas uma vez por carregamento da página.

## Eventos

| Evento | Quando dispara | Parâmetros |
|---|---|---|
| `app_ready` | Carregamento da aplicação | `site_name`, `site_language`, `theme`, `device_type` (mobile/tablet/desktop), `prefers_reduced_motion` |
| `virtual_page_view` | A cada navegação de rota (SPA) | `page_path`, `page_title`, `page_location` |
| `section_view` | Seção aparece na tela (uma vez) | `section_id`, `section_name` |
| `scroll_depth` | Rolagem atinge 25, 50, 75, 90 e 100% | `percent_scrolled` |
| `nav_click` | Clique em item do menu, logo ou link do rodapé | `link_text`, `link_target`, `menu_type` (desktop/mobile/logo/footer) |
| `cta_click` | Clique em botões de chamada | `cta_id`, `cta_text`, `cta_location`, (`ai_modules_count` na seção de automação) |
| `theme_change` | Troca entre tema claro e escuro | `theme`, `method` |
| `ai_module_toggle` | Marca/desmarca uma automação com IA (chat ou relatórios) | `ai_module` (`chat-automatizado` / `relatorios-automaticos`), `action` (add/remove), `total_selected`, `interaction_location` (`automation_section` / `contact_form`) |
| `service_interest` | Clique em "Quero este serviço" (cards ou rodapé) | `service_id`, `service_name`, `interaction_location` |
| `case_click` | Clique em um projeto do portfólio (link externo) | `project_name`, `link_url`, `outbound` |
| `faq_toggle` | Abre/fecha uma pergunta do FAQ | `faq_question`, `faq_position`, `action` (open/close) |
| `contact_click` | Clique em WhatsApp/Instagram/GitHub | `contact_channel`, `interaction_location` |
| `form_start` | Primeira interação com o formulário | `form_id` |
| `form_error` | Envio com campos inválidos | `form_id`, `error_fields` (lista com os nomes dos campos) |
| `generate_lead` | Envio válido do formulário (abre o WhatsApp) | `form_id`, `lead_channel`, `service_interest`, `ai_modules_count`, `ai_modules`, `has_company`, `has_message` |

### `cta_id` existentes

`header_proposta`, `hero_primary`, `hero_secondary`, `hero_scroll`, `automation_proposta`

### `interaction_location` existentes

`services_grid`, `footer`, `footer_list`, `faq`, `contact_section`, `floating_button`

## Exemplo de payload

```js
{
  event: 'generate_lead',
  form_id: 'contato_proposta',
  lead_channel: 'whatsapp',
  service_interest: 'crm',
  ai_modules_count: 2,
  ai_modules: ['chat-automatizado', 'relatorios-automaticos'],
  has_company: true,
  has_message: true
}
```

## Como conectar o GTM e o GA4 no futuro

1. Crie o container no Google Tag Manager.
2. Cole o `<script>` do GTM em `src/index.html`, no comentário `GOOGLE TAG MANAGER (FUTURO)`, e o `<noscript>` logo após a abertura do `<body>`.
3. No GTM, crie a tag **Google Tag** com o ID de medição do GA4.
4. Para cada evento da tabela, crie:
   - um **acionador** do tipo *Evento personalizado* com o nome do evento (ex.: `generate_lead`);
   - **variáveis da camada de dados** para os parâmetros (ex.: `service_interest`);
   - uma tag **Evento do GA4** que envie o evento com esses parâmetros.
5. No GA4, marque `generate_lead` como **evento principal (conversão)** e registre os parâmetros usados em relatórios como **dimensões personalizadas**.
6. Para `virtual_page_view`, envie um `page_view` no GA4 e desative a medição automática de mudanças de histórico, para não contar em dobro.

## Como adicionar um novo evento

1. Adicione o nome em `DL_EVENTS` (`analytics.events.ts`).
2. Dispare com `this.dataLayer.push(DL_EVENTS.MEU_EVENTO, { ... })` no componente, ou direto no HTML:

```html
<a appTrackClick="cta_click" [trackParams]="{ cta_id: 'meu_botao', cta_location: 'hero' }">...</a>
```

3. Documente o evento na tabela acima.

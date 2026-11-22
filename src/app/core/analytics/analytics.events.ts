/**
 * Catálogo de eventos enviados ao window.dataLayer.
 *
 * Os nomes seguem o padrão snake_case recomendado pelo GA4.
 * Documentação completa (parâmetros e exemplos): docs/DATALAYER.md
 *
 * IMPORTANTE: nunca envie dados pessoais (nome, e-mail, telefone) ao dataLayer.
 * O GA4 proíbe PII e isso também protege a empresa perante a LGPD.
 */
export const DL_EVENTS = {
  APP_READY: 'app_ready',
  VIRTUAL_PAGE_VIEW: 'virtual_page_view',
  SECTION_VIEW: 'section_view',
  SCROLL_DEPTH: 'scroll_depth',
  NAV_CLICK: 'nav_click',
  CTA_CLICK: 'cta_click',
  THEME_CHANGE: 'theme_change',
  AI_AREA_SELECT: 'ai_area_select',
  AI_MODULE_TOGGLE: 'ai_module_toggle',
  SERVICE_INTEREST: 'service_interest',
  CASE_CLICK: 'case_click',
  FAQ_TOGGLE: 'faq_toggle',
  CONTACT_CLICK: 'contact_click',
  FORM_START: 'form_start',
  FORM_ERROR: 'form_error',
  GENERATE_LEAD: 'generate_lead',
} as const;

export type DataLayerEventName = (typeof DL_EVENTS)[keyof typeof DL_EVENTS];

export type DataLayerParams = Record<string, string | number | boolean | string[] | null | undefined>;

export interface DataLayerPayload extends DataLayerParams {
  event: DataLayerEventName;
}

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
  }
}

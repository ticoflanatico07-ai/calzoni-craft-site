export const WHATSAPP_NUMBER = "5593992079482";
export const PHONE_DISPLAY = "(93) 99207-9482";
export const SECONDARY_WHATSAPP_NUMBER = "5593992162374";
export const SECONDARY_PHONE_DISPLAY = "(93) 99216-2374";

export const PIZZA_SIZES = [
  { name: "Pizza Pequena", slices: 4, flavors: 1, price: 28, startingFrom: true },
  { name: "Pizza Média", slices: 6, flavors: 2, price: 38, startingFrom: true },
  { name: "Pizza Grande", slices: 8, flavors: 2, price: 53, startingFrom: true },
  { name: "Pizza Grande 4 Estações", slices: 8, flavors: 4, price: 80, startingFrom: false },
] as const;

export const LOYALTY_COUPONS_REQUIRED = 10;
export const getSecondaryWhatsAppLink = () => `https://wa.me/${SECONDARY_WHATSAPP_NUMBER}?${new URLSearchParams({ text: "Olá! Gostaria de atendimento." })}`;

export const BUSINESS_HOURS = {
  openDays: [2, 3, 4, 5, 6, 0],
  closedDay: 1,
  openDaysLabel: "Terça a domingo",
  closedDayLabel: "Segunda-feira",
  openingTime: "19h",
  closingTime: "23h",
} as const;

/** Cardápio digital (Anota Aí) usado nos botões "Peça Agora" */
export const ANOTAAI_LINK = "https://pedido.anota.ai/loja/anotaai-calzoni-pizzaria?f=msa";

export type WhatsAppSource =
  | "hero"
  | "navbar_desktop"
  | "navbar_mobile_scrolled"
  | "navbar_mobile_menu"
  | "contact_section"
  | "floating_button";

/**
 * Gera um link do WhatsApp com mensagem pré-preenchida limpa.
 * O rastreamento da origem é feito via eventos de analytics (GA4 / Meta Pixel),
 * não pelo texto da mensagem.
 */
export const getWhatsAppLink = (_source?: WhatsAppSource): string => {
  const params = new URLSearchParams({
    text: "Olá! Gostaria de fazer um pedido.",
  });
  return `https://wa.me/${WHATSAPP_NUMBER}?${params.toString()}`;
};

// Fallback genérico (mantido para compatibilidade)
export const WHATSAPP_LINK = getWhatsAppLink("floating_button");

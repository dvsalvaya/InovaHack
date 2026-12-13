export const PAYMENT_METHODS = [
  { id: "dinheiro", label: "Dinheiro" },
  { id: "debito", label: "Débito" },
  { id: "pix", label: "Pix" },
  { id: "arariboia", label: "Arariboia" },
] as const;

export type PaymentId = (typeof PAYMENT_METHODS)[number]["id"];

export function paymentLabel(id: string): string {
  return PAYMENT_METHODS.find((p) => p.id === id)?.label ?? id;
}

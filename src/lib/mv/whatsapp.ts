import { RECIPIENTS } from "../../content/mv/familyMessage";
import type { RecipientId } from "../../content/mv/types";

export function buildFamilyMessage(input: {
  name: string;
  recipient: RecipientId;
}): string {
  const { greeting, plural } = RECIPIENTS[input.recipient];
  const verb = plural ? "vocês respeitem" : "você respeite";
  const signature = input.name.trim() || "Com carinho";
  return [
    `${greeting} Quero compartilhar uma decisão importante: sou doador(a) de órgãos e tecidos. 💚`,
    `No Brasil, é a família que autoriza a doação (Lei nº 10.211/2001). Por isso, peço que ${verb} a minha vontade se um dia for preciso.`,
    "Conversar em vida acolhe quem fica.",
    `— ${signature}`,
    "#SouDoador #SetembroVerde",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return "https://wa.me/?text=" + encodeURIComponent(message);
}

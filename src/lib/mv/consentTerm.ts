import { CONSENT } from "../../content/mv/consent";
import type { OrganId, RelationshipId } from "../../content/mv/types";

export const BLANK = "______________________";

export type ConsentInput = {
  declarantName: string;
  documentId: string;
  relationship: RelationshipId;
  donorName: string;
  cityUf: string;
  organs: OrganId[];
  date: Date;
};

export type ConsentTerm = {
  header: string;
  title: string;
  notice: string;
  legalBasis: string;
  fields: { label: string; value: string }[];
  organs: { label: string; checked: boolean }[];
  clauses: { title: string; text: string }[];
  signatures: [string, string];
};

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const orNothing = (s: string) => s.trim() || BLANK;

/** Um órgão como aparece no termo: "[X] Rins" ou "[ ] Rins". */
export const organLabel = (o: ConsentTerm["organs"][number]) =>
  `${o.checked ? "[X]" : "[ ]"} ${o.label}`;

/** Linha única de órgãos, usada no .docx: itens separados por dois espaços. */
export const organsLine = (organs: ConsentTerm["organs"]) =>
  organs.map(organLabel).join("  ");

export function buildConsentTerm(
  input: ConsentInput,
  mode: "preenchido" | "branco",
): ConsentTerm {
  const filled = mode === "preenchido";
  let values: string[];
  if (filled) {
    const relationship =
      CONSENT.relationships.find((r) => r.id === input.relationship)?.label ??
      BLANK;
    const donor =
      input.donorName.trim() ||
      (input.relationship === "titular"
        ? "Não se aplica (declaração em vida)"
        : BLANK);
    const city = input.cityUf.trim();
    values = [
      orNothing(input.declarantName),
      orNothing(input.documentId),
      relationship,
      donor,
      city ? `${city}, ${dateFormat.format(input.date)}` : BLANK,
    ];
  } else {
    values = Array<string>(5).fill(BLANK);
  }
  const labels = [
    "Autorizante / declarante",
    "CPF ou RG",
    "Grau de parentesco / condição",
    "Nome do(a) doador(a)",
    "Local e data",
  ];
  const organs = CONSENT.organs.map((o) => ({
    label: o.label,
    checked: filled && input.organs.includes(o.id),
  }));
  return {
    header: CONSENT.header,
    title: CONSENT.title,
    notice: CONSENT.notice,
    legalBasis: CONSENT.legalBasis,
    fields: labels.map((label, i) => ({ label, value: values[i] })),
    organs,
    clauses: CONSENT.clauses.map((c) => ({ ...c })),
    signatures: [CONSENT.signatures[0], CONSENT.signatures[1]],
  };
}

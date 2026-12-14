import { describe, expect, test } from "vitest";
import { BLANK, buildConsentTerm, organsLine } from "./consentTerm";
import { exportConsentDocx } from "./consentDocx";

const input = {
  declarantName: "Maria",
  documentId: "123",
  relationship: "titular",
  donorName: "",
  cityUf: "João Pessoa - PB",
  organs: ["rins", "corneas"],
  date: new Date(2026, 11, 1),
} as const;

describe("consentTerm", () => {
  test("termo preenchido", () => {
    const t = buildConsentTerm(
      { ...input, organs: [...input.organs] },
      "preenchido",
    );
    expect(t.organs.filter((o) => o.checked).map((o) => o.label)).toEqual(["Rins", "Córneas"]);
    expect(t.organs).toHaveLength(7);
    expect(organsLine(t.organs)).toBe(
      "[X] Rins  [ ] Coração  [ ] Pulmões  [ ] Fígado  [ ] Pâncreas  [X] Córneas  [ ] Tecidos (pele, ossos e valvas cardíacas)",
    );
    expect(t.fields).toContainEqual({
      label: "Local e data",
      value: "João Pessoa - PB, 01/12/2026",
    });
    expect(t.fields).toContainEqual({
      label: "Nome do(a) doador(a)",
      value: "Não se aplica (declaração em vida)",
    });
    expect(t.notice).toMatch(/modelo educativo/);
  });
  test("termo em branco não tem nenhum dado", () => {
    const t = buildConsentTerm(
      { ...input, organs: [...input.organs] },
      "branco",
    );
    t.fields.forEach((f) => expect(f.value).toBe(BLANK));
    expect(t.organs.every((o) => !o.checked)).toBe(true);
    expect(organsLine(t.organs)).not.toContain("[X]");
    expect(JSON.stringify(t)).not.toContain("Maria");
  });
  test("organsLine junta [X]/[ ] e o rótulo com dois espaços", () => {
    expect(
      organsLine([
        { label: "Rins", checked: true },
        { label: "Fígado", checked: false },
      ]),
    ).toBe("[X] Rins  [ ] Fígado");
  });
  test("exporta .docx", async () => {
    const blob = await exportConsentDocx(
      buildConsentTerm({ ...input, organs: [...input.organs] }, "preenchido"),
    );
    expect(blob.size).toBeGreaterThan(0);
  });
});

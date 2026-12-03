import { describe, expect, test } from "vitest";
import { buildFamilyMessage, buildWhatsAppUrl } from "./whatsapp";

describe("whatsapp", () => {
  test("mensagem para a mãe no singular, com nome", () => {
    const m = buildFamilyMessage({
      name: "  Conceição & Filhos ",
      recipient: "mae",
    });
    expect(m.startsWith("Oi, mãe!")).toBe(true);
    expect(m).toContain("peço que você respeite");
    expect(m).toContain("— Conceição & Filhos");
    expect(m).toContain("Lei nº 10.211/2001");
  });
  test('família no plural; sem nome assina "Com carinho"', () => {
    const m = buildFamilyMessage({ name: "", recipient: "familia" });
    expect(m).toContain("peço que vocês respeitem");
    expect(m).toContain("— Com carinho");
  });
  test("URL do WhatsApp codifica acentos e &", () => {
    const url = buildWhatsAppUrl("Oi, mãe! A & B");
    expect(url).toBe("https://wa.me/?text=Oi%2C%20m%C3%A3e!%20A%20%26%20B");
    expect(decodeURIComponent(url.split("text=")[1])).toBe("Oi, mãe! A & B");
  });
});

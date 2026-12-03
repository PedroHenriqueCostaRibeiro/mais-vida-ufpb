import type { FaqCategory, FaqItem } from "../../content/mv/types";
import { normalizeText } from "./normalize";

export function searchFaq(
  items: FaqItem[],
  query: string,
  category: FaqCategory | "todas" = "todas",
): FaqItem[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (category !== "todas" && item.category !== category) return false;
    const haystack = normalizeText(`${item.question} ${item.answer}`);
    return words.every((w) => haystack.includes(w));
  });
}

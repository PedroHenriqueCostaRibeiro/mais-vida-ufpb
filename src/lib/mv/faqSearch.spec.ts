import { expect, test } from "vitest";
import { FAQ } from "../../content/mv/faq";
import { searchFaq } from "./faqSearch";

test("busca ignora acentos e caixa", () => {
  expect(searchFaq(FAQ, "velorio").map((f) => f.id)).toEqual([
    "corpo-do-doador",
  ]);
  expect(searchFaq(FAQ, "CARTORIO")[0].question).toMatch(/cartório/);
  expect(searchFaq(FAQ, "")).toHaveLength(FAQ.length);
  expect(searchFaq(FAQ, "xyzw")).toEqual([]);
  expect(searchFaq(FAQ, "", "transplante-renal")).toHaveLength(10);
});

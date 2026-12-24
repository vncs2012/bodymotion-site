import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

for (const path of ["privacidade", "excluir-conta"]) {
  test(`/${path}/ explica o prazo da assinatura sem exigir JavaScript`, () => {
    const html = readFileSync(new URL(`../public/${path}/index.html`, import.meta.url), "utf8");
    assert.doesNotMatch(html, /<(script|iframe|form)\b/i);
    assert.match(html, /O pedido de exclusão não cancela a assinatura/);
    assert.match(html, /Durante os 30 dias[^.]*podem ocorrer cobranças/);
    assert.match(html, /Somente na eliminação definitiva[^.]*solicita[^.]*cancelamento da renovação/);
    assert.match(html, /confirmação pode ficar pendente/);
    assert.match(html, /desistir da exclusão[^.]*mantém as condições anteriores/);
    if (path === "excluir-conta") {
      assert.match(html, /podem ocorrer cobranças[\s\S]*href="https:\/\/app\.bodymotion\.pro\/excluir-conta"/);
      assert.match(html, /mailto:suporte@bodymotion\.pro/);
    }
  });
}

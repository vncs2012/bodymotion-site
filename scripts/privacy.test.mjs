import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

for (const path of ["privacidade", "excluir-conta"]) {
  test(`/${path}/ explica o prazo da assinatura sem exigir JavaScript`, () => {
    const html = readFileSync(new URL(`../public/${path}/index.html`, import.meta.url), "utf8");
    assert.doesNotMatch(html, /<(script|iframe|form)\b/i);
    assert.match(html, /O pedido de exclusão não cancela a assinatura/);
    assert.match(html, /Durante os 30 dias[^.]*podem ocorrer cobranças/);
    assert.match(html, /Se a tela informar que o cancelamento da renovação será solicitado na exclusão definitiva[^.]*ao fim do prazo/);
    assert.match(html, /Se o aviso não aparecer[^.]*não conte com o cancelamento automático/);
    assert.match(html, /Fale com o suporte antes de excluir a conta/);
    assert.match(html, /Sair de uma equipe não cancela o plano dos demais membros/);
    assert.doesNotMatch(html, /Somente na eliminação definitiva da conta[^.]*solicita ao provedor/);
    assert.match(html, /confirmação pode ficar pendente/);
    assert.match(html, /desistir da exclusão[^.]*mantém as condições anteriores/);
    assert.match(html, /prazo mínimo de guarda é de 20 anos a partir do último registro/);
    assert.match(html, /não significam que o descarte ocorre automaticamente/);
    assert.match(html, /mailto:suporte@bodymotion.pro/);
    if (path === "excluir-conta") {
      assert.match(html, /podem ocorrer cobranças[\s\S]*href="https:\/\/app\.bodymotion\.pro\/excluir-conta"/);
    }
  });
}

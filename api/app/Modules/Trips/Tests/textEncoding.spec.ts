import { test } from "@japa/runner";
import { normalizeCsvTextField } from "App/Common/utils/textEncoding";

test.group("normalizeCsvTextField", () => {
  test("preserva ASCII e aplica trim", ({ assert }) => {
    assert.equal(normalizeCsvTextField("  BANGU  "), "BANGU");
    assert.equal(normalizeCsvTextField("1354020"), "1354020");
  });

  test("preserva UTF-8 válido com acentos (regressão)", ({ assert }) => {
    assert.equal(normalizeCsvTextField("São Paulo"), "São Paulo");
    assert.equal(normalizeCsvTextField("  Rio de Janeiro  "), "Rio de Janeiro");
    assert.equal(
      normalizeCsvTextField("PANIFICACAO E CONFEITARIA MINISTRO ARY FRANCO LTDA"),
      "PANIFICACAO E CONFEITARIA MINISTRO ARY FRANCO LTDA"
    );
  });

  test("corrige UTF-8 lido como Latin-1 (mojibake típico)", ({ assert }) => {
    const correct = "JACAREPAGUÁ";
    const misread = Buffer.from(correct, "utf8").toString("latin1");
    assert.notEqual(misread, correct);
    assert.equal(normalizeCsvTextField(misread), correct);
  });

  test("string vazia e null-safe", ({ assert }) => {
    assert.equal(normalizeCsvTextField(""), "");
    assert.equal(normalizeCsvTextField("   "), "");
    assert.equal(normalizeCsvTextField(undefined), "");
    assert.equal(normalizeCsvTextField(null), "");
  });

  test("sequência ï¿½ permanece string válida (informação pode estar perdida)", ({
    assert,
  }) => {
    const out = normalizeCsvTextField("JACAREPAGUï¿½");
    assert.isString(out);
    assert.isTrue(out.length > 0);
  });
});

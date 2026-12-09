import assert from "node:assert/strict";
import test from "node:test";

import { isFooterVisible } from "./footer-visibility";

test("public pages show the site footer", () => {
  for (const path of [
    "/",
    "/catalogo",
    "/catalogo/frutas",
    "/para-produtores",
    "/sobre",
    "/ferramentas/simulador-desperdicio",
    "/termos",
    "/pagina-que-nao-existe",
  ]) {
    assert.equal(isFooterVisible(path), true, path);
  }
});

test("signed-in and sign-in areas hide it", () => {
  for (const path of [
    "/dashboard",
    "/dashboard/vendas",
    "/admin",
    "/auth/login",
    "/conta/enderecos",
    "/onboarding",
    "/sucesso",
  ]) {
    assert.equal(isFooterVisible(path), false, path);
  }
});

test("a prefix only matches a whole path segment", () => {
  assert.equal(isFooterVisible("/contato"), true);
  assert.equal(isFooterVisible("/authors"), true);
});

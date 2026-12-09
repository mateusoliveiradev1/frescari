import assert from "node:assert/strict";
import test from "node:test";

import {
  buildNoIndexMetadata,
  buildSeoMetadata,
  getBreadcrumbJsonLd,
  getFounderJsonLd,
  getHomeJsonLd,
  isCompanyEmail,
} from "./seo";

test("only company-domain mailboxes count as the organization's email", () => {
  assert.equal(isCompanyEmail("suporte@frescari.com.br"), true);
  assert.equal(isCompanyEmail("Contato@Frescari.com"), true);
  assert.equal(isCompanyEmail("someone@gmail.com"), false);
  assert.equal(isCompanyEmail("frescari.com.br@gmail.com"), false);
  assert.equal(isCompanyEmail(undefined), false);
  assert.equal(isCompanyEmail(""), false);
});

test("getBreadcrumbJsonLd numbers items and uses absolute URLs", () => {
  const breadcrumb = getBreadcrumbJsonLd("/ferramentas", [
    { name: "Início", path: "/" },
    { name: "Ferramentas", path: "/ferramentas" },
  ]);

  assert.equal(breadcrumb["@type"], "BreadcrumbList");
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => [item.position, item.item]),
    [
      [1, "http://localhost:3000/"],
      [2, "http://localhost:3000/ferramentas"],
    ],
  );
});

test("buildSeoMetadata adds canonical, robots and social preview defaults", () => {
  const metadata = buildSeoMetadata({
    description: "Catálogo vivo de oferta local",
    path: "/catalogo",
    title: "Catálogo | Frescari",
  });
  const robots = metadata.robots;

  assert.equal(
    metadata.alternates?.canonical,
    "http://localhost:3000/catalogo",
  );
  assert.ok(robots && typeof robots !== "string");
  assert.equal(robots.index, true);
  assert.equal(robots.follow, true);
  assert.equal(metadata.openGraph?.url, "http://localhost:3000/catalogo");
  assert.ok(Array.isArray(metadata.openGraph?.images));
  assert.ok(metadata.twitter?.images);
});

test("buildNoIndexMetadata disables indexing and link following", () => {
  const metadata = buildNoIndexMetadata({
    description: "Área autenticada",
    path: "/auth/login",
    title: "Acesso | Frescari",
  });
  const robots = metadata.robots;

  assert.ok(robots && typeof robots !== "string");
  assert.equal(robots.index, false);
  assert.equal(robots.follow, false);
});

test("getHomeJsonLd returns organization and website entities", () => {
  const jsonLd = getHomeJsonLd();
  const organization = jsonLd[0] as { logo?: string };

  assert.equal(Array.isArray(jsonLd), true);
  assert.equal(jsonLd.length, 3);
  assert.equal(
    organization.logo,
    "http://localhost:3000/web-app-manifest-512x512.png",
  );
});

test("the organization's founder points at the Person on /sobre", () => {
  const organization = getHomeJsonLd()[0] as { founder?: { "@id": string } };
  const founder = getFounderJsonLd();

  assert.equal(founder["@id"], "http://localhost:3000/sobre#founder");
  assert.equal(organization.founder?.["@id"], founder["@id"]);
  assert.equal(founder.name, "Mateus Oliveira");
  assert.equal(founder.homeLocation.address.addressLocality, "Pirangi");
  assert.equal(
    founder.image,
    "http://localhost:3000/sobre/mateus-oliveira.jpg",
  );
});

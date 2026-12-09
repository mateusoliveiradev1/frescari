import type { Metadata } from "next";

import { buildNoIndexMetadata } from "@/lib/seo";

type AuthPage = {
  description: string;
  path: string;
  title: string;
};

// Auth pages stay out of the index, but each one names itself: its own
// title and a canonical to its own URL, so none points at another page.
const authPages = {
  forgotPassword: {
    description:
      "Recupere o acesso à sua conta Frescari: enviamos um link para redefinir a senha no seu email.",
    path: "/auth/forgot-password",
    title: "Recuperar senha | Frescari",
  },
  login: {
    description:
      "Entre na sua conta Frescari para comprar hortifruti direto do produtor ou gerenciar suas vendas.",
    path: "/auth/login",
    title: "Entrar | Frescari",
  },
  register: {
    description:
      "Crie sua conta Frescari como restaurante comprador ou como produtor que vende direto.",
    path: "/auth/register",
    title: "Criar conta | Frescari",
  },
  resetPassword: {
    description: "Defina uma nova senha para a sua conta Frescari.",
    path: "/auth/reset-password",
    title: "Redefinir senha | Frescari",
  },
  verified: {
    description: "Seu email foi confirmado na Frescari.",
    path: "/auth/verified",
    title: "Email confirmado | Frescari",
  },
  verifyEmail: {
    description: "Confirme seu email para ativar a sua conta Frescari.",
    path: "/auth/verify-email",
    title: "Confirme seu email | Frescari",
  },
} satisfies Record<string, AuthPage>;

export function buildAuthPageMetadata(page: keyof typeof authPages): Metadata {
  return buildNoIndexMetadata(authPages[page]);
}

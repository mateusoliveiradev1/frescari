import { redirect } from "next/navigation";

import { getPostAuthRedirectPath } from "@/lib/post-auth-redirect";
import { getRequestAuthSession } from "@/lib/server-session";

import { buildAuthPageMetadata } from "../auth-metadata";
import { RegisterForm } from "./register-form";

export const dynamic = "force-dynamic";
export const metadata = buildAuthPageMetadata("register");

export default async function RegisterPage() {
  const session = await getRequestAuthSession();

  if (session?.user) {
    redirect(getPostAuthRedirectPath(session.user));
  }

  return <RegisterForm />;
}

import { isAuthEmailDeliveryConfigured } from "@/lib/auth-email";

import { buildAuthPageMetadata } from "../auth-metadata";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata = buildAuthPageMetadata("forgotPassword");

export default function ForgotPasswordPage() {
  return (
    <ForgotPasswordForm
      emailDeliveryConfigured={isAuthEmailDeliveryConfigured()}
    />
  );
}

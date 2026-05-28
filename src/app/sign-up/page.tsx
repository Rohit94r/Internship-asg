import type { Metadata } from "next";

import { AuthPage } from "@/components/landing/auth-page";

export const metadata: Metadata = {
  title: "Sign Up",
};

export default function SignUpPage() {
  return <AuthPage mode="sign-up" />;
}

import type { Metadata } from "next";
import Link from "next/link";

import { AuthCard } from "../../../features/auth/components/auth-card";
import { RegisterForm } from "../../../features/auth/components/register-form";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Upload your notes and start asking questions."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-primary underline-offset-4 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}

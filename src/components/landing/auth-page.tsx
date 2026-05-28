"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, GitBranch, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const authSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type AuthValues = z.infer<typeof authSchema>;

export function AuthPage({ mode }: { mode: "sign-in" | "sign-up" }) {
  const isSignIn = mode === "sign-in";
  const router = useRouter();
  const form = useForm<AuthValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit() {
    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[.95fr_1.05fr]">
      <section className="fine-grid flex items-center justify-center border-r border-border px-6 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border bg-cream/80 p-6 shadow-soft">
          <Link href="/" className="text-sm font-bold text-teal">
            ExplainMyCode AI
          </Link>
          <h1 className="mt-6 font-serif text-4xl text-navy">
            {isSignIn ? "Welcome back." : "Create your workspace."}
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            {isSignIn
              ? "Sign in to analyze repositories and continue architecture reviews."
              : "Start validating generated codebases with repo-aware AI intelligence."}
          </p>

          <div className="mt-6 grid gap-3">
            <Button type="button" variant="secondary" className="w-full justify-center">
              <GitBranch className="h-4 w-4" />
              Continue with GitHub
            </Button>
            <Button type="button" variant="secondary" className="w-full justify-center">
              <Mail className="h-4 w-4" />
              Continue with Google
            </Button>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">
            <span className="h-px flex-1 bg-border" />
            or
            <span className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                {...form.register("email")}
              />
              {form.formState.errors.email ? (
                <p className="text-xs font-medium text-danger">
                  {form.formState.errors.email.message}
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                {...form.register("password")}
              />
              {form.formState.errors.password ? (
                <p className="text-xs font-medium text-danger">
                  {form.formState.errors.password.message}
                </p>
              ) : null}
            </div>
            <Button type="submit" className="w-full justify-center">
              {isSignIn ? "Sign in" : "Create account"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            {isSignIn ? "No account yet?" : "Already have an account?"}{" "}
            <Link
              href={isSignIn ? "/sign-up" : "/sign-in"}
              className="font-bold text-teal"
            >
              {isSignIn ? "Sign up" : "Sign in"}
            </Link>
          </p>
        </div>
      </section>

      <section className="relative hidden overflow-hidden bg-navy lg:block">
        <div className="fine-grid absolute inset-0 opacity-20" />
        <div className="relative z-10 flex h-full items-center justify-center p-12">
          <div className="max-w-lg text-cream">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-teal-50">
              Architecture validation
            </p>
            <h2 className="mt-5 font-serif text-6xl leading-tight">
              Review AI-built systems before production.
            </h2>
            <p className="mt-5 text-base leading-8 text-cream/70">
              Clerk can be enabled with environment keys. Without keys, this page stays usable as a deploy-safe demo auth surface.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

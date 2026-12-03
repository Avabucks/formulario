export const dynamic = "force-dynamic";
import packageJson from "@/package.json";
import { LoginForm } from "@/src/components/auth/login-form";
import { Pi } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `Accedi - ${packageJson.displayName}`,
  description: `Accedi a ${packageJson.displayName} per creare, organizzare e gestire i tuoi formulari personali e cheat sheet scientifici.`,
  alternates: {
    canonical: "/login",
  },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-1 flex-col items-center justify-center gap-6 p-5">
      <Link
        href="/"
        className="flex min-h-11 items-center gap-2 text-lg font-bold tracking-tight"
      >
        <Pi className="size-6" aria-hidden />
        {packageJson.displayName}
      </Link>
      <LoginForm className="w-full max-w-sm" />
      <Link
        href="/community/page/1"
        className="flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        Guarda i formulari della community
      </Link>
    </div>
  );
}

"use client";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/src/components/ui/card";
import {
  signInWithCredential,
  signOut,
  GoogleAuthProvider,
} from "firebase/auth";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { auth } from "@/src/lib/firebase";
import { cn } from "@/src/lib/utils";
import { useEffect, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { isInAppBrowser } from "@/src/lib/in-app-browser";
import { InAppNotice } from "./in-app-notice";
import { Spinner } from "../ui/spinner";
import Script from "next/script";
import { useTheme } from "next-themes";

type User = {
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [scriptError, setScriptError] = useState(false);
  const searchParams = useSearchParams();
  const inApp = useSyncExternalStore(
    () => () => {},
    () => isInAppBrowser(navigator.userAgent),
    () => false,
  );
  const { resolvedTheme } = useTheme();
  const opensFormulario = searchParams.get("next")?.startsWith("/formulario/");

  const saveUserAndRedirect = (user: User) => {
    localStorage.setItem("email", user.email ?? "");
    localStorage.setItem("name", user.displayName ?? "");
    localStorage.setItem("photoURL", user.photoURL ?? "");

    const next = searchParams.get("next") || "/home";
    router.refresh();
    router.push(next);
    (globalThis as unknown as { umami?: any }).umami?.track("created_account");
  };

  const handleGoogleLoad = () => {
    if (!window.google) return;

    window.google.accounts.id.initialize({
      client_id:
        process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
        "69453402916-lsasjrcj77oiri129k5udhouodde4f7s.apps.googleusercontent.com",
      use_fedcm_for_prompt: true,
      callback: async (response: any) => {
        setLoading(true);
        try {
          const credential = GoogleAuthProvider.credential(response.credential);
          const result = await signInWithCredential(auth, credential);
          const idToken = await result.user.getIdToken();

          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken }),
          });
          if (!res.ok) throw new Error(`login ${res.status}`);

          saveUserAndRedirect(result.user);
        } catch (error: any) {
          console.error("Errore durante l'accesso con Google:", error.message);
          toast.error("Errore durante l'accesso con Google. Riprova.", {
            position: "bottom-center",
          });
          setLoading(false);
        }
      },
    });

    const btnContainer = document.getElementById("google-signin-btn");
    if (btnContainer) {
      btnContainer.innerHTML = ""; // Evita duplicazioni o sovrapposizioni
      window.google.accounts.id.renderButton(btnContainer, {
        type: "standard",
        theme: resolvedTheme === "dark" ? "filled_black" : "outline",
        size: "large",
        text: "continue_with",
        shape: "rectangular",
        locale: "it",
        width: Math.min(400, btnContainer.clientWidth || 272),
      });
    }
  };

  useEffect(() => {
    signOut(auth).then(() => {
      ["email", "name", "photoURL"].forEach((key) =>
        localStorage.removeItem(key),
      );
    });
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.google) {
      handleGoogleLoad();
    }
  }, [resolvedTheme]);

  const title = inApp
    ? "Apri FormulaBase nel browser"
    : opensFormulario
      ? "Accedi per aprire il formulario"
      : "Accedi o crea un account";

  return (
    <div className={className} {...props}>
      <Script
        src="https://accounts.google.com/gsi/client"
        async
        defer
        onLoad={handleGoogleLoad}
        onError={() => setScriptError(true)}
      />
      <Card className="gap-6 pt-6">
        <CardHeader className="gap-2 px-6">
          <h1 className="text-xl font-semibold tracking-tight text-balance">
            {title}
          </h1>
          {!inApp && (
            <p className="leading-relaxed text-muted-foreground">
              Ritrovi i tuoi formulari o ne inizi uno nuovo. Ti basta un account
              Google.
            </p>
          )}
        </CardHeader>
        <CardContent className="px-6">
          {inApp && <InAppNotice />}
          <div className={cn("min-h-11", inApp && "hidden")}>
            {loading && (
              <p
                role="status"
                className="flex min-h-11 items-center justify-center gap-2 text-sm text-muted-foreground"
              >
                <Spinner /> Accesso in corso...
              </p>
            )}
            {scriptError && (
              <div role="alert" className="flex flex-col gap-3 text-sm">
                <p>
                  Il pulsante di Google non si è caricato. Controlla la
                  connessione o disattiva il blocco annunci.
                </p>
                <Button
                  variant="outline"
                  className="h-11"
                  onClick={() => window.location.reload()}
                >
                  Ricarica la pagina
                </Button>
              </div>
            )}
            <div
              id="google-signin-btn"
              style={{ colorScheme: "light" }}
              className={cn(
                "min-h-11 w-full items-center justify-center gap-2 text-sm text-muted-foreground",
                loading || scriptError ? "hidden" : "flex",
              )}
            >
              <Spinner /> Caricamento...
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t bg-muted/50 px-6 py-4">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Accedendo accetti i{" "}
            <Link href="/terms" className="underline underline-offset-4">
              Termini di servizio
            </Link>{" "}
            e l&apos;
            <Link href="/privacy" className="underline underline-offset-4">
              Informativa sulla privacy
            </Link>
            .
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

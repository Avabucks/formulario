"use client";

import { Button } from "@/src/components/ui/button";
import { toast } from "sonner";

export function InAppNotice() {
  const openInBrowser = () => {
    const { host, pathname, search } = window.location;
    window.location.href = `intent://${host}${pathname}${search}#Intent;scheme=https;action=android.intent.action.VIEW;end`;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copiato. Incollalo in Safari o Chrome.", {
        position: "top-center",
      });
    } catch {
      toast.error("Copia non riuscita. Seleziona il link qui sotto.", {
        position: "top-center",
      });
    }
  };

  return (
    <div className="flex w-full flex-col gap-4 text-sm leading-relaxed">
      <p>
        Google non permette l&apos;accesso dentro TikTok, Instagram e app
        simili. Ti basta aprire questa pagina nel browser del telefono.
      </p>
      <ol className="list-decimal space-y-1 pl-5">
        <li>Tocca i tre puntini o l&apos;icona di condivisione in alto.</li>
        <li>Scegli «Apri nel browser».</li>
      </ol>
      <p>Non trovi la voce? Copia il link e incollalo in Safari o Chrome.</p>
      {/Android/i.test(navigator.userAgent) && (
        <Button className="h-12 w-full text-base" onClick={openInBrowser}>
          Apri nel browser
        </Button>
      )}
      <Button
        variant="outline"
        className="h-12 w-full text-base"
        onClick={copyLink}
      >
        Copia il link
      </Button>
      <p className="break-all text-xs text-muted-foreground select-all">
        {window.location.href}
      </p>
    </div>
  );
}

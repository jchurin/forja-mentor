"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
      <input readOnly value={url} aria-label="Enlace a tu perfil público" onFocus={(e) => e.currentTarget.select()}
        className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 text-sm" data-testid="public-link" />
      <Button type="button" variant="secondary" onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
        } catch {}
      }}>{copied ? "Copiado" : "Copiar enlace"}</Button>
    </div>
  );
}

"use client";

import { useId, useState } from "react";

const inputClass =
  "h-12 w-full rounded-lg border border-line bg-bg px-4 text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/30";

export function PasswordField({
  id,
  name = "password",
  label = "Contraseña",
  autoComplete,
  hint,
  error,
  minLength,
}: {
  id: string;
  name?: string;
  label?: string;
  autoComplete: "current-password" | "new-password";
  hint?: string;
  error?: string;
  minLength?: number;
}) {
  const [visible, setVisible] = useState(false);
  const hintId = useId();
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          required
          minLength={minLength}
          maxLength={512}
          spellCheck={false}
          autoCapitalize="none"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputClass} pr-24`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-controls={id}
          aria-pressed={visible}
          className="absolute inset-y-1 right-1 rounded-md px-3 text-sm font-semibold text-accent hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-accent"
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
      </div>
      {hint && <p id={hintId} className="mt-1.5 text-sm text-ink-2">{hint}</p>}
      {error && <p id={errorId} role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}

export function EmailField({ defaultValue, error }: { defaultValue?: string; error?: string }) {
  return (
    <div>
      <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        maxLength={254}
        defaultValue={defaultValue}
        placeholder="tu@email.com"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "email-error" : undefined}
        className={inputClass}
      />
      {error && <p id="email-error" role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}

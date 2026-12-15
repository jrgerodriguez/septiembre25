"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/auth";
import { ErrorMessage } from "./CamisaFields";

const inputClasses =
  "w-full rounded-xl border border-brand-400 bg-brand-800 px-4 py-2.5 text-brand-50 placeholder:text-brand-300 transition-colors focus:border-celeste focus:outline-none focus:ring-4 focus:ring-celeste/25";

const labelClasses = "text-sm font-medium text-brand-100";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, { error: null });

  return (
    <form
      action={formAction}
      className="flex w-full flex-col gap-6 rounded-3xl border border-brand-500/60 bg-brand-600 p-6 shadow-xl shadow-black/20 sm:p-9"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className={labelClasses}>
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="tucorreo@ejemplo.com"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className={labelClasses}>
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          placeholder="••••••••"
          className={inputClasses}
        />
      </div>

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 w-full rounded-full bg-celeste px-6 py-3.5 text-base font-semibold text-brand-800 shadow-lg shadow-black/20 transition-all hover:bg-celeste-light focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-celeste/40 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}

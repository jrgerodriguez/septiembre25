"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/auth";
import { ErrorMessage } from "./CamisaFields";

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-brand-50/40 px-4 py-2.5 text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";

const labelClasses = "text-sm font-medium text-stone-700";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, { error: null });

  return (
    <form
      action={formAction}
      className="flex w-full flex-col gap-6 rounded-3xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-100/50 sm:p-9"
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
        className="mt-2 w-full rounded-full bg-brand-500 px-6 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-200 transition-all hover:bg-brand-600 hover:shadow-brand-300 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}

"use client";

import { useState, useRef, useActionState } from "react";
import CamisaFields, { ErrorMessage } from "./CamisaFields";
import { crearNuevoPedido } from "@/lib/actions/actions";


const inputClasses =
  "w-full rounded-xl border border-brand-400 bg-brand-800 px-4 py-2.5 text-brand-50 placeholder:text-brand-300 transition-colors focus:border-celeste focus:outline-none focus:ring-4 focus:ring-celeste/25";

const labelClasses = "text-sm font-medium text-brand-100";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-wider text-celeste">
      {children}
    </h2>
  );
}

// Type de Camisa
type Camisa = { id: string };

// Funcion para agregar otro campo de camisa.
function createCamisa(): Camisa {
  return { id: crypto.randomUUID() };
}

export default function OrderForm() {

  const [state, formAction, isPending] = useActionState(crearNuevoPedido, { error: null, success: false, errorTipo: null })
  const [camisas, setCamisas] = useState<Camisa[]>(() => [{ id: "camisa-inicial" }]);
  const [whatsappError, setWhatsappError] = useState<string | null>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);

  function removerCamisa(id: string): void {
    setCamisas(prev => {
      if(prev.length === 1) return prev;
      return prev.filter(camisa => camisa.id !== id)
    })
  }

  if (state.success) {
    return (
      <div className="flex w-full flex-col items-center gap-4 rounded-3xl border border-brand-500/60 bg-brand-600 p-10 text-center shadow-xl shadow-black/20">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-celeste/15 text-celeste">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-6 w-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <h2 className="text-xl font-semibold text-brand-50">¡Pedido enviado!</h2>
        <p className="text-sm text-brand-200">
          Gracias por tu pedido. Te contactaremos por WhatsApp para confirmar los detalles.
        </p>
      </div>
    );
  }

  return (
    <form
    className="flex w-full flex-col gap-8 rounded-3xl border border-brand-500/60 bg-brand-600 p-6 shadow-xl shadow-black/20 sm:p-9"
    action={formAction}
    >
      <div className="flex flex-col gap-5">
        <SectionTitle>Datos de contacto</SectionTitle>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="nombre" className={labelClasses}>
            Nombre <span className="text-celeste">*</span>
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            placeholder="Tu nombre completo"
            className={inputClasses}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="whatsapp" className={labelClasses}>
            Número de WhatsApp <span className="text-celeste">*</span>
          </label>
          <input
            ref={whatsappRef}
            id="whatsapp"
            name="whatsapp"
            type="tel"
            required
            placeholder="Ej: +503 7123 4567"
            className={inputClasses}
            onChange={() => setWhatsappError(null)}
            onInvalid={(e) => {
              e.preventDefault();
              setWhatsappError("Ingresa tu número de WhatsApp.");
              whatsappRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
          />
          <p className="text-xs text-brand-300">Incluye tu código de país.</p>
          {whatsappError && <ErrorMessage>{whatsappError}</ErrorMessage>}
        </div>
      </div>

      <div className="h-px w-full bg-brand-500/60" />

      {/* Campo de camisas con id para separa cada una */}

      {camisas.map((camisa, index) => (
        <CamisaFields key={camisa.id} numero={index + 1} id={camisa.id} onEliminar={removerCamisa} puedeEliminar={camisas.length > 1}/>
      ))}

      <button
        type="button"
        className="w-full rounded-full border-2 border-dashed border-brand-400 px-6 py-3 text-sm font-medium text-celeste transition-colors hover:border-celeste hover:bg-celeste/10"
        onClick={() => setCamisas(prev => [...prev, createCamisa()])}
      >
        + Agregar camisa
      </button>

      {state.error && state.errorTipo === "imagen" ? (
        <ErrorMessage>Tu imagen no se pudo subir (debe ser PNG o JPG), pero tus datos quedaron guardados. Te escribimos por WhatsApp para ayudarte con el diseño.</ErrorMessage>
      ) : state.error && state.errorTipo === "general" ? (
        <ErrorMessage>Algo salio mal, intentalo de nuevo mas tarde.</ErrorMessage>
      ): null}

      <button
        type="submit"
        className="mt-2 w-full rounded-full bg-celeste px-6 py-3.5 text-base font-semibold text-brand-800 shadow-lg shadow-black/20 transition-all hover:bg-celeste-light focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-celeste/40 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
        disabled={isPending}
      >
        {isPending ? 'Enviando...' : 'Enviar Pedido'}
      </button>
    </form>
  );
}

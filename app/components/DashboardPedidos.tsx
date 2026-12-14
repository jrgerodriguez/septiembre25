"use client";

import { useState, useTransition } from "react";
import { actualizarEstadoPedido } from "@/lib/actions/pedidos";
import { Estado, PedidoConCamisas } from "@/lib/types";
import { eliminarPedido } from "@/lib/actions/pedidos";

const ESTADOS: { value: Estado; label: string }[] = [
  { value: "nuevo", label: "Nuevo" },
  { value: "en_proceso", label: "En proceso" },
  { value: "completado", label: "Completado" },
];

const estadoBadgeClasses: Record<Estado, string> = {
  nuevo: "bg-brand-100 text-brand-600",
  en_proceso: "bg-amber-100 text-amber-700",
  completado: "bg-emerald-100 text-emerald-700",
};

const estadoTextClasses: Record<Estado, string> = {
  nuevo: "text-brand-600",
  en_proceso: "text-amber-600",
  completado: "text-emerald-600",
};

const selectClasses =
  "rounded-full border border-brand-100 bg-brand-50/40 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";

const filtroActivoClasses: Record<Estado, string> = {
  nuevo: "border-brand-500 bg-brand-500 text-white",
  en_proceso: "border-amber-500 bg-amber-500 text-white",
  completado: "border-emerald-500 bg-emerald-500 text-white",
};

const filtroInactivoClasses: Record<Estado, string> = {
  nuevo: "border-brand-200 bg-white text-brand-400 hover:bg-brand-50",
  en_proceso: "border-amber-200 bg-white text-amber-500 hover:bg-amber-50",
  completado: "border-emerald-200 bg-white text-emerald-500 hover:bg-emerald-50",
};

function whatsappHref(numero: string) {
  const digitos = numero.replace(/\D/g, "");
  return `https://wa.me/${digitos}`;
}

function PedidoCard({ pedido }: { pedido: PedidoConCamisas }) {
  const [estado, setEstado] = useState<Estado>(pedido.estado);
  const [error, setError] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isPendingBorrar, startTransitionBorrar] = useTransition();


  function handleEstadoChange(nuevoEstado: Estado) {
    const anterior = estado;
    setEstado(nuevoEstado);
    setError(null);

    startTransition(async () => {
      const resultado = await actualizarEstadoPedido(pedido.id, nuevoEstado);
      if (resultado.error) {
        setEstado(anterior);
        setError(resultado.error);
      }
    });
  }

  function handleBorrarPedido(pedidoId: string) {

    startTransitionBorrar(async () => {
      const resultado = await eliminarPedido(pedidoId)

      if(resultado.error) {
        setModalError(resultado.error);
        return
      }

      setIsModalOpen(false)
    });
  }

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-brand-50 pb-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-600">
            {pedido.nombre.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-base font-semibold text-stone-900">{pedido.nombre}</p>
            <p className="mt-0.5 text-xs text-stone-400">{pedido.created_at}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide ${estadoBadgeClasses[estado]}`}
          >
            {ESTADOS.find((e) => e.value === estado)?.label}
          </span>

          <select
            value={estado}
            disabled={isPending}
            onChange={(e) => handleEstadoChange(e.target.value as Estado)}
            className={`${selectClasses} disabled:opacity-60`}
          >
            {ESTADOS.map((e) => (
              <option key={e.value} value={e.value}>
                {e.label}
              </option>
            ))}
          </select>

          <a
            href={whatsappHref(pedido.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12.001 2C6.478 2 2 6.478 2 12c0 1.85.494 3.622 1.436 5.166L2 22l4.98-1.395A9.947 9.947 0 0 0 12 22c5.523 0 10-4.478 10-10S17.523 2 12.001 2zm0 18.03c-1.652 0-3.244-.451-4.635-1.301l-.332-.198-3.451.969.925-3.418-.216-.343A7.99 7.99 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8.001 8z" />
            </svg>
            WhatsApp
          </a>

          <button
            type="button"
            aria-label="Eliminar pedido"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-500 transition-colors hover:bg-red-50"
            onClick={() => setIsModalOpen(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7h12M9.5 7V5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7m-8 0 .6 12.1a1.5 1.5 0 0 0 1.5 1.4h5.8a1.5 1.5 0 0 0 1.5-1.4L18 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div>
        <p className="mb-3 text-xs font-semibold tracking-wider text-stone-400 uppercase">
          Camisas ({pedido.camisas.length})
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {pedido.camisas.map((camisa) => (
            <div
              key={camisa.id}
              className="flex items-center gap-4 rounded-xl border border-brand-100 bg-brand-50/20 p-3"
            >
              {camisa.imagen_url ? (
                <div className="relative shrink-0">
                  <img
                    src={camisa.imagen_url}
                    alt={`Diseño de camisa ${camisa.color}`}
                    className="h-36 w-36 rounded-lg border border-brand-100 bg-white object-contain"
                  />
                  <a
                    href={`${camisa.imagen_url}?download`}
                    aria-label="Descargar imagen"
                    className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-stone-900/70 text-white transition-colors hover:bg-brand-500"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="h-4 w-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>
                  </a>
                </div>
              ) : (
                <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-lg border border-dashed border-brand-200 bg-white text-center text-xs text-stone-400">
                  Sin imagen
                </div>
              )}

              <div className="min-w-0 flex-1 text-sm">
                <p className="font-medium text-stone-900">
                  {camisa.color} · Talla {camisa.talla}
                </p>
                {camisa.detalles && <p className="mt-0.5 text-stone-500">{camisa.detalles}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 px-4">
          <div className="w-full max-w-sm rounded-2xl border border-brand-100 bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-stone-900">¿Eliminar este pedido?</h2>
            <p className="mt-2 text-sm text-stone-500">
              Se eliminará el pedido de <span className="font-medium text-stone-700">{pedido.nombre}</span> junto
              con sus camisas. Esta acción no se puede deshacer.
            </p>

            {modalError && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {modalError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setModalError(null); 
                  setIsModalOpen(false)
                }}
                className="rounded-full border border-brand-200 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-brand-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                className="rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
                onClick={() => handleBorrarPedido(pedido.id)}
                disabled={isPendingBorrar}
              >
                {isPendingBorrar ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPedidos({ pedidos }: { pedidos: PedidoConCamisas[] }) {
  const [filtros, setFiltros] = useState<Record<Estado, boolean>>({
    nuevo: true,
    en_proceso: true,
    completado: false,
  });

  function toggleFiltro(estado: Estado) {
    setFiltros((prev) => ({ ...prev, [estado]: !prev[estado] }));
  }

  const conteos = pedidos.reduce(
    (acc, pedido) => {
      acc[pedido.estado] += 1;
      return acc;
    },
    { nuevo: 0, en_proceso: 0, completado: 0 } as Record<Estado, number>
  );

  const pedidosVisibles = pedidos.filter((pedido) => filtros[pedido.estado]);

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {ESTADOS.map((e) => (
          <div key={e.value} className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:p-5">
            <p className="text-xs font-medium tracking-wider text-stone-400 uppercase">{e.label}</p>
            <p className={`mt-2 text-2xl font-semibold sm:text-3xl ${estadoTextClasses[e.value]}`}>
              {conteos[e.value]}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {ESTADOS.map((e) => (
          <button
            key={e.value}
            type="button"
            onClick={() => toggleFiltro(e.value)}
            className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
              filtros[e.value] ? filtroActivoClasses[e.value] : filtroInactivoClasses[e.value]
            }`}
          >
            {filtros[e.value] && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                className="h-3 w-3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
              </svg>
            )}
            {e.label}
            <span className={filtros[e.value] ? "text-white/80" : "opacity-70"}>{conteos[e.value]}</span>
          </button>
        ))}
      </div>

      {pedidosVisibles.length === 0 ? (
        <p className="rounded-2xl border border-brand-100 bg-white p-6 text-center text-sm text-stone-400">
          No hay pedidos para mostrar.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {pedidosVisibles.map((pedido) => (
            <PedidoCard key={pedido.id} pedido={pedido} />
          ))}
        </div>
      )}
    </div>
  );
}

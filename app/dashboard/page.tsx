import Image from "next/image";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/auth";
import { logout } from "@/lib/actions/auth";
import DashboardPedidos from "@/components/DashboardPedidos";
import { PedidoConCamisas } from "@/lib/types";

export default async function Dashboard() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data } = await supabase
    .from("pedidos")
    .select("*, camisas(*)")
    .order("created_at", { ascending: false });

  const pedidos: PedidoConCamisas[] = (data ?? []).map((pedido) => ({
    ...pedido,
    created_at: new Date(pedido.created_at).toLocaleDateString("es-SV", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/El_Salvador",
    }),
  }));

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-brand-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <div className="relative aspect-[9/5] w-28 overflow-hidden rounded-lg">
              <Image
                src="/logo2.png"
                alt="Pretty Nice Studio"
                fill
                priority
                sizes="112px"
                className="scale-[1.35] object-cover"
              />
            </div>
            <p className="text-xs text-stone-400">Panel de administración</p>
          </div>

          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border border-brand-200 px-4 py-2 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-50"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-stone-900">Pedidos</h1>
          <p className="mt-1 text-sm text-stone-500">
            {pedidos.length} {pedidos.length === 1 ? "pedido registrado" : "pedidos registrados"}
          </p>
        </div>

        <DashboardPedidos pedidos={pedidos} />
      </main>
    </div>
  );
}

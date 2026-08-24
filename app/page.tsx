import OrderForm from "@/components/OrderForm";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-rose-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-50 blur-3xl" />

      <div className="relative w-full max-w-xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-xs font-medium tracking-wide text-rose-600">
            Pedido personalizado
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Septiembre 25
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-stone-500">
            Cuéntanos qué diseño tienes en mente y lo imprimimos tal como lo imaginaste.
          </p>
        </div>
        <OrderForm />
      </div>
    </main>
  );
}

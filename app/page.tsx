import Image from "next/image";
import OrderForm from "@/components/OrderForm";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-50 blur-3xl" />

      <div className="relative w-full max-w-xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-medium tracking-wide text-brand-600">
            Pedido personalizado
          </span>
          <h1 className="relative mx-auto mt-4 aspect-[9/5] w-64 overflow-hidden rounded-2xl shadow-sm sm:w-80">
            <Image
              src="/logo2.png"
              alt="Pretty Nice Studio"
              fill
              priority
              sizes="(min-width: 640px) 320px, 256px"
              className="scale-[1.35] object-cover"
            />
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

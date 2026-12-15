import LoginForm from "@/components/LoginForm";

export default function Login() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-900/50 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-celeste/15 px-3 py-1 text-xs font-medium tracking-wide text-celeste">
            Panel de administración
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-brand-50 sm:text-5xl">
            Iniciar sesión
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-brand-200">
            Ingresa tus credenciales para acceder a los pedidos.
          </p>
        </div>

        <LoginForm />
      </div>
    </main>
  );
}

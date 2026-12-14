export default function Footer() {
  return (
    <footer className="border-t border-brand-100 py-6">
      <p className="text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Septiembre 25. Todos los derechos reservados.
      </p>
    </footer>
  );
}

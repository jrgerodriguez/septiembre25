export default function Footer() {
  return (
    <footer className="border-t border-brand-600 bg-brand-800 py-6">
      <p className="text-center text-sm text-brand-300">
        © {new Date().getFullYear()} Septiembre 25. Todos los derechos reservados.
      </p>
    </footer>
  );
}

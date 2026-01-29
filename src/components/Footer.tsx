export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="mb-2">
          &copy; {new Date().getFullYear()} Ariel Rueda. Todos los derechos reservados.
        </p>
        <p className="text-sm">
          Desarrollado con React, TypeScript y Supabase
        </p>
      </div>
    </footer>
  );
}

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-xl font-bold text-dark">
          VG<span className="text-primary">.</span>
        </a>
        <div className="flex gap-8">
          <a href="#about" className="hover:text-primary transition-colors">Sobre mí</a>
          <a href="#projects" className="hover:text-primary transition-colors">Proyectos</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contacto</a>
        </div>
      </div>
    </nav>
  );
}

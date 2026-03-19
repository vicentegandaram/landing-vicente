export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Disponible para nuevos proyectos
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-dark mb-6 leading-tight">
          Hola, soy <span className="text-primary">Vicente Gándara</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Joven emprendedor de la UAI apasionado por crear soluciones innovadoras 
          que impacten positivamente en la sociedad.
        </p>
        <div className="flex gap-4 justify-center">
          <a 
            href="#contact" 
            className="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Hablemos
          </a>
          <a 
            href="#projects" 
            className="border-2 border-slate-300 text-dark px-8 py-4 rounded-lg font-semibold hover:border-primary hover:text-primary transition-all"
          >
            Ver proyectos
          </a>
        </div>
        <div className="mt-16 flex justify-center gap-8 text-slate-500">
          <div className="text-center">
            <p className="text-3xl font-bold text-dark">3+</p>
            <p className="text-sm">Proyectos</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-dark">UAI</p>
            <p className="text-sm">Estudiante</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-dark">2024</p>
            <p className="text-sm">Emprendedor</p>
          </div>
        </div>
      </div>
    </section>
  );
}

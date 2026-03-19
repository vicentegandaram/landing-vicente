export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Disponible para nuevos proyectos
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-dark mb-4 leading-tight">
          <span className="text-primary">Vicente Gándara Maturana</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-2">
          Ingeniero Comercial & Business Automation Specialist
        </p>
        <p className="text-lg text-primary font-medium mb-8">
          MSc Innovation & Entrepreneurship (UAI)
        </p>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Me especializo en la intersección de estrategia de negocios y tecnología, 
          automatizando procesos operativos y financieros para maximizar eficiencia y crecimiento.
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
        <div className="mt-16 flex justify-center gap-12 text-slate-500">
          <div className="text-center">
            <p className="text-3xl font-bold text-dark">Anglo American</p>
            <p className="text-sm">Planificación y Finanzas</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-dark">B2B</p>
            <p className="text-sm">Marketing y Ventas</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-dark">2020</p>
            <p className="text-sm">Founder</p>
          </div>
        </div>
      </div>
    </section>
  );
}

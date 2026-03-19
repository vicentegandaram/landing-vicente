export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-dark mb-6">
              Sobre <span className="text-primary">mí</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Cuento con experiencia optimizando KPIs en multinacionales como Anglo American y 
              escalando procesos de ventas B2B mediante herramientas CRM y análisis de datos para 
              maximizar la eficiencia y el crecimiento. Lidero proyectos independientes desarrollando 
              modelos de negocio desde cero.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Educación</p>
                <p className="text-slate-600 text-sm">MSc Innovation (UAI) - Cursando</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Ubicación</p>
                <p className="text-slate-600 text-sm">Santiago, Chile</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Experiencia</p>
                <p className="text-slate-600 text-sm">Anglo American, Ad Influence</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Enfoque</p>
                <p className="text-slate-600 text-sm">Tech & Business Strategy</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Habilidades</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>CRM Automation</span>
                    <span>90%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Análisis de Datos</span>
                    <span>85%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>React / Node.js / Python</span>
                    <span>75%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Estrategia B2B</span>
                    <span>95%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '95%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

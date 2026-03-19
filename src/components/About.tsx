export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-dark mb-6">
              Sobre <span className="text-primary">mí</span>
            </h2>
            <p className="text-lg text-slate-600 mb-4">
              Soy estudiante de la Universidad Adolfo Ibáñez con una pasión innata 
              por el emprendimiento y la innovación. Me especializo en identificar 
              problemas y crear soluciones creativas que generen valor real.
            </p>
            <p className="text-lg text-slate-600 mb-6">
              Mi objetivo es combinar mi formación académica con habilidades prácticas 
              para desarrollar proyectos que marquen la diferencia en el mundo empresarial 
              y social.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Educación</p>
                <p className="text-slate-600 text-sm">UAI - Administración</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Ubicación</p>
                <p className="text-slate-600 text-sm">Santiago, Chile</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Intereses</p>
                <p className="text-slate-600 text-sm">Tech, Startups, Innovación</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold text-dark">Objetivo</p>
                <p className="text-slate-600 text-sm">Crear impacto positivo</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Habilidades</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Gestión de Proyectos</span>
                    <span>90%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Desarrollo Web</span>
                    <span>85%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Business Strategy</span>
                    <span>80%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full" style={{width: '80%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Comunicación</span>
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

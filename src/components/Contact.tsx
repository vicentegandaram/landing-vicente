export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark mb-4">
            Hable<span className="text-primary">mos</span>
          </h2>
          <p className="text-lg text-slate-600">
            ¿Tienes un proyecto en mente? Me encantaría escucharte
          </p>
        </div>
        <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Información de contacto</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    ✉️
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Email</p>
                    <p className="font-medium">vigentegandaram@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    📍
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Ubicación</p>
                    <p className="font-medium">Santiago, Chile</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    📱
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Teléfono</p>
                    <p className="font-medium">+56 9 2610 9014</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    💼
                  </div>
                  <div>
                    <p className="text-sm text-white/70">LinkedIn</p>
                    <p className="font-medium">linkedin.com/in/vicentegandaram</p>
                  </div>
                </div>
              </div>
            </div>
            <form className="space-y-4">
              <div>
                <input 
                  type="text" 
                  placeholder="Tu nombre"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Tu email"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Tu mensaje"
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-white text-primary font-bold py-4 rounded-lg hover:bg-white/90 transition-colors"
              >
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

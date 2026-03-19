interface Project {
  title: string;
  description: string;
  tags: string[];
  color: string;
}

const projects: Project[] = [
  {
    title: "StartupHub UAI",
    description: "Plataforma para conectar emprendedores de la UAI con inversores y mentores del ecosistema startup.",
    tags: ["Web App", "React", "Node.js"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "EcoTrack",
    description: "App móvil para rastrear y reducir la huella de carbono personal con desafíos gamificados.",
    tags: ["Mobile", "React Native", "Firebase"],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "MentorMatch",
    description: "Sistema de matching entre estudiantes y mentores profesionales para guiar decisiones de carrera.",
    tags: ["Full Stack", "Python", "ML"],
    color: "from-purple-500 to-pink-500"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark mb-4">
            Mis <span className="text-primary">Proyectos</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Proyectos emprendedores desarrollados durante mi tiempo en la UAI
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 group"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-4xl">🚀</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

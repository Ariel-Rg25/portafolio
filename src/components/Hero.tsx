import { Github, Mail, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-5xl font-bold shadow-2xl">
              AR
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            Ariel Rueda
          </h1>

          <p className="text-2xl md:text-3xl text-blue-200 mb-6 font-light">
            Desarrollador Full-Stack
          </p>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Estudiante de desarrollo de software especializado en crear aplicaciones web modernas
            con tecnologías de vanguardia
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin size={20} className="text-blue-400" />
              <span>Quito, Ecuador</span>
            </div>
            <a
              href="mailto:agrueda@puce.edu.ec"
              className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors"
            >
              <Mail size={20} className="text-blue-400" />
              <span>agrueda@puce.edu.ec</span>
            </a>
            <a
              href="https://github.com/Ariel-Rg25"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors"
            >
              <Github size={20} className="text-blue-400" />
              <span>Ariel-Rg25</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Contáctame
            </a>
            <a
              href="#projects"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300"
            >
              Ver Proyectos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

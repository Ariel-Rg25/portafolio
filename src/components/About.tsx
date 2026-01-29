import { Code2, Rocket, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
          Perfil Profesional
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12 shadow-xl mb-12">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              Estudiante de desarrollo de software con experiencia práctica en el diseño y
              construcción de aplicaciones web utilizando tecnologías modernas como{' '}
              <span className="font-semibold text-blue-600">React</span>,{' '}
              <span className="font-semibold text-blue-600">Node.js</span> y consumo de{' '}
              <span className="font-semibold text-blue-600">APIs REST</span>.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              He trabajado en proyectos académicos bajo metodologías ágiles (Scrum), integrando
              bases de datos y desarrollando soluciones web completas. Poseo conocimientos sólidos
              en control de versiones con Git y trabajo colaborativo mediante GitHub.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Code2 size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Desarrollo Full-Stack
              </h3>
              <p className="text-gray-600">
                Experiencia en frontend y backend con tecnologías modernas
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Rocket size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Metodologías Ágiles
              </h3>
              <p className="text-gray-600">
                Trabajo con Scrum y desarrollo iterativo de software
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Trabajo Colaborativo
              </h3>
              <p className="text-gray-600">
                Control de versiones con Git y colaboración en GitHub
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

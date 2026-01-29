import { Leaf, Globe, Server } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Aplicación de Monitoreo Ambiental',
      description: 'Aplicación web/móvil que permite calcular el consumo energético del celular, huella de carbono y enviar estadísticas diarias y semanales al usuario.',
      icon: Leaf,
      color: 'from-green-500 to-emerald-500',
      technologies: ['React', 'APIs REST', 'Scrum', 'JavaScript'],
      features: [
        'Cálculo de consumo energético',
        'Medición de huella de carbono',
        'Notificaciones y estadísticas',
        'Documentación técnica completa'
      ]
    },
    {
      title: 'Consumo de APIs REST',
      description: 'Implementación de conexión frontend-backend con manejo de peticiones HTTP y pruebas exhaustivas.',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      technologies: ['JavaScript', 'JSON', 'Postman', 'HTTP'],
      features: [
        'Métodos GET y POST',
        'Manejo de respuestas JSON',
        'Pruebas con Postman',
        'Integración frontend-backend'
      ]
    },
    {
      title: 'Configuración de SuiteCRM',
      description: 'Instalación y configuración de SuiteCRM en servidor Ubuntu mediante conexión SSH.',
      icon: Server,
      color: 'from-orange-500 to-red-500',
      technologies: ['Linux', 'Ubuntu', 'SSH', 'PuTTY'],
      features: [
        'Conexión SSH con PuTTY',
        'Instalación en Ubuntu',
        'Configuración de servidor',
        'Administración de sistemas'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
          Proyectos Realizados
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg max-w-2xl mx-auto">
          Proyectos académicos y prácticos que demuestran mis habilidades técnicas
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 mb-4 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon size={32} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Características:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 mt-1.5"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

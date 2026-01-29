import { Code, Layers, Database, GitBranch, Zap } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Lenguajes y Tecnologías',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      skills: ['JavaScript', 'HTML5', 'CSS3', 'JSON']
    },
    {
      title: 'Frontend',
      icon: Layers,
      color: 'from-purple-500 to-pink-500',
      skills: ['React', 'APIs REST', 'Formularios', 'Diseño Responsive']
    },
    {
      title: 'Backend',
      icon: Zap,
      color: 'from-green-500 to-emerald-500',
      skills: ['Node.js', 'Express', 'HTTP (GET, POST)', 'Postman']
    },
    {
      title: 'Base de Datos',
      icon: Database,
      color: 'from-orange-500 to-red-500',
      skills: ['MongoDB', 'Modelado de datos', 'Consultas']
    },
    {
      title: 'Control de Versiones',
      icon: GitBranch,
      color: 'from-indigo-500 to-blue-500',
      skills: ['Git', 'GitHub', 'Fork', 'Pull Request']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
          Conocimientos Técnicos
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg max-w-2xl mx-auto">
          Tecnologías y herramientas con las que trabajo para desarrollar soluciones web modernas
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-14 h-14 mb-4 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-center text-gray-700"
                    >
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Otras Competencias
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2"></span>
                <span className="text-gray-700">Instalación de sistemas en servidor Linux (Ubuntu)</span>
              </div>
              <div className="flex items-start">
                <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2"></span>
                <span className="text-gray-700">Conexión SSH (PuTTY)</span>
              </div>
              <div className="flex items-start">
                <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2"></span>
                <span className="text-gray-700">Manejo de terminal (PowerShell, Bash)</span>
              </div>
              <div className="flex items-start">
                <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2"></span>
                <span className="text-gray-700">SuiteCRM en servidor Ubuntu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

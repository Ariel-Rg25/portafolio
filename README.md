# Portafolio de Ariel Rueda

Portafolio profesional full-stack desarrollado con React, TypeScript, Tailwind CSS y Supabase.

## Características

- Diseño moderno y responsive
- Formulario de contacto con persistencia en Supabase
- Secciones: Hero, Perfil, Habilidades, Proyectos, Contacto
- Optimizado para producción

## Tecnologías Utilizadas

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Supabase (Base de datos)
- Lucide React (Iconos)

## Estructura del Proyecto

```
/
├── src/
│   ├── components/        # Componentes de React
│   │   ├── Hero.tsx      # Sección principal
│   │   ├── About.tsx     # Perfil profesional
│   │   ├── Skills.tsx    # Habilidades técnicas
│   │   ├── Projects.tsx  # Proyectos realizados
│   │   ├── Contact.tsx   # Formulario de contacto
│   │   └── Footer.tsx    # Pie de página
│   ├── lib/
│   │   └── supabase.ts   # Cliente de Supabase
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Punto de entrada
│   └── index.css         # Estilos globales
├── .env                   # Variables de entorno
├── package.json
└── vite.config.ts
```

## Instalación Local

1. Clona el repositorio:
```bash
git clone https://github.com/Ariel-Rg25/portafolio.git
cd portafolio
```

2. Instala las dependencias:
```bash
npm install
```

3. Las variables de entorno ya están configuradas en `.env`

4. Ejecuta el servidor de desarrollo (esto se hace automáticamente)

5. Abre tu navegador en `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea la versión de producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Ejecuta el linter

## Base de Datos

El proyecto utiliza Supabase para almacenar los mensajes de contacto. La tabla `contact_messages` incluye:

- `id` - Identificador único
- `name` - Nombre del contacto
- `email` - Email del contacto
- `message` - Mensaje enviado
- `created_at` - Fecha de creación
- `read` - Estado de lectura

## Despliegue

El proyecto está listo para ser desplegado en plataformas como:

- Vercel
- Netlify
- GitHub Pages

## Autor

**Ariel Rueda**
- Email: agrueda@puce.edu.ec
- GitHub: [@Ariel-Rg25](https://github.com/Ariel-Rg25)
- Ubicación: Quito, Ecuador

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

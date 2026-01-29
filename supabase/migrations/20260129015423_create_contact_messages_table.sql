/*
  # Tabla de mensajes de contacto del portafolio

  1. Nueva Tabla
    - `contact_messages`
      - `id` (uuid, primary key) - Identificador único del mensaje
      - `name` (text) - Nombre de la persona que contacta
      - `email` (text) - Email de contacto
      - `message` (text) - Mensaje enviado
      - `created_at` (timestamptz) - Fecha de creación del mensaje
      - `read` (boolean) - Indica si el mensaje fue leído
  
  2. Seguridad
    - Habilitar RLS en la tabla `contact_messages`
    - Política para permitir INSERT a usuarios anónimos (formulario público)
    - Política para permitir SELECT solo a usuarios autenticados (admin)
  
  3. Notas Importantes
    - Los mensajes pueden ser enviados por usuarios no autenticados
    - Solo usuarios autenticados pueden leer los mensajes (para futuro panel admin)
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  read boolean DEFAULT false
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can send contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view contact messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);
/*
  # Create Portfolio Cards and Testimonials Tables

  1. New Tables
    - `portfolio_cards`
      - `id` (uuid, primary key)
      - `title` (text)
      - `category` (text)
      - `image_url` (text)
      - `description` (text)
      - `created_at` (timestamp)
    - `testimonials`
      - `id` (uuid, primary key)
      - `client_name` (text)
      - `text` (text)
      - `rating` (integer)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (portfolio and testimonials are public)
*/

CREATE TABLE IF NOT EXISTS portfolio_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  image_url text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  text text NOT NULL,
  rating integer NOT NULL DEFAULT 5,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view portfolio cards"
  ON portfolio_cards
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can view testimonials"
  ON testimonials
  FOR SELECT
  TO public
  USING (true);

INSERT INTO portfolio_cards (title, category, image_url, description) VALUES
  ('Manutenção em Móveis Sob Medida', 'Manutenção', 'https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=600', 'Serviços especializados de manutenção para móveis sob medida. Reparos, ajustes e restaurações para manter seus móveis em perfeito estado.'),
  ('Marcenaria Profissional', 'Marcenaria', 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600', 'Trabalhos em madeira de alta qualidade com acabamento impecável. Projetos personalizados conforme suas necessidades.'),
  ('Pintura de Qualidade', 'Pintura', 'https://images.pexels.com/photos/1909650/pexels-photo-1909650.jpeg?auto=compress&cs=tinysrgb&w=600', 'Serviços profissionais de pintura com técnicas modernas. Transforme seus espaços com acabamento perfeito.'),
  ('Montagem de Móveis', 'Montagem', 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600', 'Montagem segura e eficiente de móveis diversos. Serviço rápido e com garantia de qualidade.');

INSERT INTO testimonials (client_name, text, rating) VALUES
  ('João Silva', 'Excelente trabalho! A manutenção dos meus móveis ficou perfeita. Muito profissional e atencioso.', 5),
  ('Maria Santos', 'Recomendo fortemente! Os serviços de pintura transformaram meu espaço. Impecável!', 5),
  ('Carlos Costa', 'Profissionalismo de ponta. Montou todos os móveis perfeitamente. Voltarei com certeza.', 5);

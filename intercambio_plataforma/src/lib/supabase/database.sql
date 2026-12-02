-- =============================================
-- Schema: Plataforma de Intercâmbio de Idiomas
-- =============================================

-- Extensão para UUIDs
create extension if not exists "uuid-ossp";

-- Tabela de programas
create table programs (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text not null,
  country text not null,
  city text not null,
  language text not null,
  school_name text not null,
  duration_weeks_min integer not null,
  duration_weeks_max integer not null,
  price_from numeric(10,2) not null,
  currency text not null default 'USD',
  age_min integer not null default 16,
  age_max integer not null default 99,
  accommodation_included boolean not null default false,
  image_url text,
  gallery text[] default '{}',
  highlights text[] default '{}',
  rating numeric(3,2) default 0,
  reviews_count integer default 0,
  category text not null default 'idiomas',
  is_featured boolean default false,
  created_at timestamptz default now()
);

-- Tabela de perfis (estende auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  nationality text,
  created_at timestamptz default now()
);

-- Tabela de cotações/inquiries
create table inquiries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete set null,
  program_id uuid not null references programs(id) on delete cascade,
  name text not null,
  email text not null,
  phone text,
  message text,
  desired_start date,
  duration_weeks integer,
  status text not null default 'pending' check (status in ('pending','contacted','enrolled','cancelled')),
  created_at timestamptz default now()
);

-- Tabela de avaliações
create table reviews (
  id uuid primary key default uuid_generate_v4(),
  program_id uuid not null references programs(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- RLS (Row Level Security)
alter table programs enable row level security;
alter table profiles enable row level security;
alter table inquiries enable row level security;
alter table reviews enable row level security;

-- Policies: programs (público para leitura)
create policy "Programs are viewable by everyone"
  on programs for select using (true);

create policy "Only admins can insert programs"
  on programs for insert
  with check (auth.jwt() ->> 'role' = 'admin');

create policy "Only admins can update programs"
  on programs for update
  using (auth.jwt() ->> 'role' = 'admin');

create policy "Only admins can delete programs"
  on programs for delete
  using (auth.jwt() ->> 'role' = 'admin');

-- Policies: profiles
create policy "Users can view their own profile"
  on profiles for select using (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update using (auth.uid() = id);

create policy "Profile is created on signup"
  on profiles for insert with check (auth.uid() = id);

-- Policies: inquiries
create policy "Users can view their own inquiries"
  on inquiries for select using (auth.uid() = user_id);

create policy "Anyone can create an inquiry"
  on inquiries for insert with check (true);

-- Policies: reviews
create policy "Reviews are viewable by everyone"
  on reviews for select using (true);

create policy "Authenticated users can write reviews"
  on reviews for insert with check (auth.uid() = user_id);

-- Trigger: atualiza rating do programa quando review é inserida
create or replace function update_program_rating()
returns trigger as $$
begin
  update programs
  set
    rating = (select avg(rating) from reviews where program_id = new.program_id),
    reviews_count = (select count(*) from reviews where program_id = new.program_id)
  where id = new.program_id;
  return new;
end;
$$ language plpgsql;

create trigger on_review_insert
  after insert on reviews
  for each row execute function update_program_rating();

-- Trigger: cria perfil automaticamente após signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Dados de exemplo
insert into programs (name, slug, description, country, city, language, school_name, duration_weeks_min, duration_weeks_max, price_from, currency, age_min, age_max, accommodation_included, image_url, highlights, category, is_featured) values
(
  'Inglês Intensivo em Dublin',
  'ingles-intensivo-dublin',
  'Aprenda inglês na capital da Irlanda com um dos programas mais renomados da Europa. Dublin oferece uma cena cultural vibrante, segurança e a famosa hospitalidade irlandesa.',
  'Irlanda', 'Dublin', 'Inglês', 'Dublin Language School',
  2, 52, 1200, 'EUR', 16, 60, false,
  'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800',
  ARRAY['Certificação Cambridge disponível','Turmas multiculturais','Atividades sociais semanais','Suporte ao estudante 24h'],
  'idiomas', true
),
(
  'Inglês + Trabalho em Toronto',
  'ingles-trabalho-toronto',
  'Combine aulas de inglês com experiência de trabalho real no Canadá. Programa ideal para quem quer melhorar o idioma enquanto vivencia a cultura canadense.',
  'Canadá', 'Toronto', 'Inglês', 'Global Language Centre',
  4, 24, 2500, 'CAD', 18, 35, true,
  'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=800',
  ARRAY['Visto de trabalho incluso','Acomodação com famílias locais','Suporte para colocação profissional','Certificado de conclusão'],
  'idiomas', true
),
(
  'Espanhol em Buenos Aires',
  'espanhol-buenos-aires',
  'Mergulhe no espanhol portenho e na cultura argentina. Buenos Aires é uma das cidades mais cosmopolitas da América Latina, perfeita para aprender espanhol.',
  'Argentina', 'Buenos Aires', 'Espanhol', 'Instituto Cervantes BA',
  1, 26, 400, 'USD', 16, 65, false,
  'https://images.unsplash.com/photo-1612294037637-ec328d0e075e?w=800',
  ARRAY['Professores nativos certificados','Excursões culturais inclusas','Tango e gastronomia','Preço acessível'],
  'idiomas', false
),
(
  'Francês em Paris',
  'frances-paris',
  'A cidade mais romântica do mundo e o berço da língua francesa. Aprenda francês com imersão total na cultura parisiense.',
  'França', 'Paris', 'Francês', 'Alliance Française Paris',
  2, 48, 1800, 'EUR', 18, 70, false,
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
  ARRAY['Instituto mais reconhecido do mundo','Exame DELF/DALF disponível','Visitas a museus e monumentos','Localização central'],
  'idiomas', true
),
(
  'Inglês em Malta',
  'ingles-malta',
  'Malta é o destino mais acessível para aprender inglês na Europa. Sol, mar e uma escola de qualidade com certificação internacional.',
  'Malta', 'St. Julian''s', 'Inglês', 'EC Malta',
  1, 52, 800, 'EUR', 16, 70, true,
  'https://images.unsplash.com/photo-1555443805-658637491dd4?w=800',
  ARRAY['País bilíngue (inglês e maltês)','Clima mediterrâneo','Aulas ao ar livre','Custo de vida baixo'],
  'idiomas', false
),
(
  'Alemão em Berlim',
  'alemao-berlim',
  'Berlim é a cidade mais cool da Europa e um dos melhores lugares para aprender alemão. Arte, música e história em cada esquina.',
  'Alemanha', 'Berlim', 'Alemão', 'Goethe Institut Berlin',
  4, 52, 1500, 'EUR', 18, 60, false,
  'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800',
  ARRAY['Instituto mais respeitado para alemão','Exame Goethe-Zertifikat','Cidade histórica e cultural','Transporte público eficiente'],
  'idiomas', false
);

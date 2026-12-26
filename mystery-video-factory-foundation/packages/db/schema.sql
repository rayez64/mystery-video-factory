CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  mode text NOT NULL CHECK (mode IN ('topic','audio')),
  format text NOT NULL CHECK (format IN ('9:16','16:9')),
  stage text NOT NULL,
  approved text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects ON DELETE CASCADE,
  url text NOT NULL,
  title text
);
CREATE TABLE scenes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects ON DELETE CASCADE,
  position int NOT NULL,
  narration text NOT NULL DEFAULT '',
  visual_prompt text NOT NULL DEFAULT '',
  start_seconds numeric,
  end_seconds numeric,
  UNIQUE (project_id, position)
);
CREATE TABLE assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects ON DELETE CASCADE,
  scene_id uuid REFERENCES scenes ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('narration','visual','music','sfx','subtitles','render')),
  path text NOT NULL,
  license text,
  source_url text
);
CREATE TABLE costs (
  id bigserial PRIMARY KEY,
  project_id uuid NOT NULL REFERENCES projects ON DELETE CASCADE,
  provider text NOT NULL,
  usd numeric(10,4) NOT NULL CHECK (usd >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

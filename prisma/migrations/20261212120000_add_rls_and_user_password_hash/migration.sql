-- Preserve existing password hashes while making their purpose explicit.
ALTER TABLE public."User" RENAME COLUMN "password" TO "passwordHash";

CREATE INDEX "Blog_createdAt_idx" ON public."Blog"("createdAt" DESC);
CREATE INDEX "Project_createdAt_idx" ON public."Project"("createdAt" DESC);

ALTER TABLE public."User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Blog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Project" ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public."User", public."Blog", public."Project"
  FROM anon, authenticated;
GRANT SELECT ON TABLE public."Blog", public."Project" TO anon, authenticated;

CREATE POLICY "Blog_public_read"
  ON public."Blog"
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Project_public_read"
  ON public."Project"
  FOR SELECT
  TO anon, authenticated
  USING (true);
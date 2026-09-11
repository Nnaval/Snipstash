-- Replace bare userId index with composite (userId, createdAt DESC) for dashboard sorting
DROP INDEX IF EXISTS "Snippet_userId_idx";
CREATE INDEX "Snippet_userId_createdAt_idx" ON "Snippet" ("userId", "createdAt" DESC);

-- Explore page: filters by isPublic=true and sorts by createdAt
CREATE INDEX "Snippet_isPublic_createdAt_idx" ON "Snippet" ("isPublic", "createdAt" DESC);

-- Language filter used on both explore and dashboard
CREATE INDEX "Snippet_language_idx" ON "Snippet" ("language");

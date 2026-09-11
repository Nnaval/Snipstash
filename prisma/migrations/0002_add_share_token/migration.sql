-- Add shareToken column (nullable first so existing rows don't fail)
ALTER TABLE "Snippet" ADD COLUMN "shareToken" TEXT;

-- Backfill existing rows with unique values using built-in Postgres UUID generator
UPDATE "Snippet" SET "shareToken" = gen_random_uuid()::text WHERE "shareToken" IS NULL;

-- Now make it NOT NULL
ALTER TABLE "Snippet" ALTER COLUMN "shareToken" SET NOT NULL;

-- Add unique index
CREATE UNIQUE INDEX "Snippet_shareToken_key" ON "Snippet"("shareToken");

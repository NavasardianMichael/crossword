-- Custom puzzles: published pages and their solvers' results (docs/CUSTOM_PLAN.md, phase 4).
CREATE TABLE "CustomPuzzle" (
    "id" TEXT NOT NULL,
    "projectId" TEXT,
    "ownerHolder" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "lang" TEXT NOT NULL,
    "format" "PuzzleFormat" NOT NULL,
    "layoutVersion" INTEGER NOT NULL,
    "data" JSONB NOT NULL,
    "helpAllowed" BOOLEAN NOT NULL,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "indexedAt" TIMESTAMP(3),
    "unlistedAt" TIMESTAMP(3),
    "reportCount" INTEGER NOT NULL DEFAULT 0,
    "playCount" INTEGER NOT NULL DEFAULT 0,
    "solveCount" INTEGER NOT NULL DEFAULT 0,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CustomPuzzle_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CustomSolve" (
    "id" TEXT NOT NULL,
    "puzzleId" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "name" TEXT,
    "seconds" INTEGER NOT NULL,
    "helped" BOOLEAN NOT NULL DEFAULT false,
    "deviceKey" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CustomSolve_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CustomPuzzle_ownerHolder_updatedAt_idx" ON "CustomPuzzle"("ownerHolder", "updatedAt");
CREATE INDEX "CustomPuzzle_projectId_idx" ON "CustomPuzzle"("projectId");
CREATE UNIQUE INDEX "CustomSolve_puzzleId_version_deviceKey_key" ON "CustomSolve"("puzzleId", "version", "deviceKey");
CREATE INDEX "CustomSolve_puzzleId_createdAt_idx" ON "CustomSolve"("puzzleId", "createdAt");

ALTER TABLE "CustomSolve" ADD CONSTRAINT "CustomSolve_puzzleId_fkey" FOREIGN KEY ("puzzleId") REFERENCES "CustomPuzzle"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- CreateTable
CREATE TABLE "CustomReport" (
    "id" TEXT NOT NULL,
    "puzzleId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "note" TEXT,
    "reporterKey" TEXT NOT NULL,
    "resolvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CustomReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CustomReport_puzzleId_reporterKey_key" ON "CustomReport"("puzzleId", "reporterKey");

-- CreateIndex
CREATE INDEX "CustomPuzzle_indexedAt_idx" ON "CustomPuzzle"("indexedAt");

-- AddForeignKey
ALTER TABLE "CustomReport" ADD CONSTRAINT "CustomReport_puzzleId_fkey" FOREIGN KEY ("puzzleId") REFERENCES "CustomPuzzle"("id") ON DELETE CASCADE ON UPDATE CASCADE;


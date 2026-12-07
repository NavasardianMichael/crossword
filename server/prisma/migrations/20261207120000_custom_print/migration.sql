-- Custom puzzles: printing (and later publishing) is paid; a print's receipt (docs/CUSTOM_PLAN.md).
ALTER TYPE "CreditReason" ADD VALUE 'customPrint';
ALTER TYPE "CreditReason" ADD VALUE 'customPublish';
ALTER TYPE "SpendReason" ADD VALUE 'customPrint';
ALTER TYPE "SpendReason" ADD VALUE 'customPublish';

CREATE TABLE "CustomPrint" (
    "id" TEXT NOT NULL,
    "holder" TEXT NOT NULL,
    "contentKey" TEXT NOT NULL,
    "lang" TEXT NOT NULL,
    "format" "PuzzleFormat" NOT NULL,
    "words" INTEGER NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CustomPrint_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CustomPrint_holder_createdAt_idx" ON "CustomPrint"("holder", "createdAt");

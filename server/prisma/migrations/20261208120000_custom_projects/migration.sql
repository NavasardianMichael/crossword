
-- CreateTable
CREATE TABLE "CustomProject" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "instructions" TEXT NOT NULL,
    "lang" TEXT NOT NULL,
    "format" "PuzzleFormat" NOT NULL,
    "items" JSONB NOT NULL,
    "wordBank" BOOLEAN NOT NULL,
    "answerKey" BOOLEAN NOT NULL,
    "helpAllowed" BOOLEAN NOT NULL,
    "completionMessage" TEXT NOT NULL,
    "seed" INTEGER,
    "published" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "editedAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CustomProject_pkey" PRIMARY KEY ("userId","id")
);

-- AddForeignKey
ALTER TABLE "CustomProject" ADD CONSTRAINT "CustomProject_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;


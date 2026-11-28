-- Reveals are paid (docs/BILLING.md): a letter costs 0.1 credit, a word 1, the whole puzzle 3.
-- Every stored amount moves to tenths of a credit, as money is kept in cents.
UPDATE "User" SET "credits" = "credits" * 10;
-- The ledger is append-only; this one rescale keeps it adding up to the balances.
UPDATE "CreditEntry" SET "delta" = "delta" * 10, "balanceAfter" = "balanceAfter" * 10;
UPDATE "Payment" SET "credits" = "credits" * 10, "refundedCredits" = "refundedCredits" * 10;
UPDATE "FreeSpend" SET "amount" = "amount" * 10;

ALTER TYPE "CreditReason" ADD VALUE 'reveal';

-- Free credits spent on a reveal do not count toward the hourly brake on free puzzles.
CREATE TYPE "SpendReason" AS ENUM ('generation', 'reveal');
ALTER TABLE "FreeSpend" ADD COLUMN "reason" "SpendReason" NOT NULL DEFAULT 'generation';

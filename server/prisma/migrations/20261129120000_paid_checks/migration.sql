-- Checking letters and clearing wrong ones became paid, like reveals (docs/BILLING.md).
ALTER TYPE "CreditReason" ADD VALUE 'check';
ALTER TYPE "CreditReason" ADD VALUE 'clearWrong';
ALTER TYPE "SpendReason" ADD VALUE 'check';
ALTER TYPE "SpendReason" ADD VALUE 'clearWrong';

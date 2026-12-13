-- A daily crossword saved as PDF is paid; its receipt is a CustomPrint row (docs/BILLING.md).
ALTER TYPE "CreditReason" ADD VALUE 'dailyPrint';
ALTER TYPE "SpendReason" ADD VALUE 'dailyPrint';

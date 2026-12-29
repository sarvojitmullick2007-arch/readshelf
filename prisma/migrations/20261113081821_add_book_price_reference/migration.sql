-- AlterTable
ALTER TABLE "Book" ADD COLUMN     "edition" TEXT,
ADD COLUMN     "priceCheckedAt" TIMESTAMP(3),
ADD COLUMN     "priceSource" TEXT,
ADD COLUMN     "referencePricePaise" INTEGER;

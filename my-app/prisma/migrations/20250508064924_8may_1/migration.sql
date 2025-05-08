-- AlterTable
ALTER TABLE "Client" ADD COLUMN     "categories" TEXT[],
ADD COLUMN     "countryCode" TEXT NOT NULL DEFAULT '+1';

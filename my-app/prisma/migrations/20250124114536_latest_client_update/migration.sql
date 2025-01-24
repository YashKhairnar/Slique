/*
  Warnings:

  - You are about to drop the column `companyIntroduction` on the `Client` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Client" DROP COLUMN "companyIntroduction",
ADD COLUMN     "companyDescription" TEXT;

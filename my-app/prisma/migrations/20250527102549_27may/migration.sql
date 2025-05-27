/*
  Warnings:

  - Added the required column `contractId` to the `ClientReview` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contractId` to the `ModelReview` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ClientReview" ADD COLUMN     "contractId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ModelReview" ADD COLUMN     "contractId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "ModelReview" ADD CONSTRAINT "ModelReview_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClientReview" ADD CONSTRAINT "ClientReview_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

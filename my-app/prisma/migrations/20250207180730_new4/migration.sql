/*
  Warnings:

  - You are about to drop the `_JobToModel` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_JobToModel" DROP CONSTRAINT "_JobToModel_A_fkey";

-- DropForeignKey
ALTER TABLE "_JobToModel" DROP CONSTRAINT "_JobToModel_B_fkey";

-- AlterTable
ALTER TABLE "Model" ADD COLUMN     "jobId" TEXT,
ADD COLUMN     "jobsLiked" TEXT[];

-- DropTable
DROP TABLE "_JobToModel";

-- AddForeignKey
ALTER TABLE "Model" ADD CONSTRAINT "Model_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE SET NULL ON UPDATE CASCADE;

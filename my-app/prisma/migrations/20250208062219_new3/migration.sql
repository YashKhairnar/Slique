/*
  Warnings:

  - You are about to drop the column `jobId` on the `Model` table. All the data in the column will be lost.
  - You are about to drop the column `jobsLiked` on the `Model` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Model" DROP CONSTRAINT "Model_jobId_fkey";

-- AlterTable
ALTER TABLE "Model" DROP COLUMN "jobId",
DROP COLUMN "jobsLiked";

-- CreateTable
CREATE TABLE "_JobToModel" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_JobToModel_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_JobToModel_B_index" ON "_JobToModel"("B");

-- AddForeignKey
ALTER TABLE "_JobToModel" ADD CONSTRAINT "_JobToModel_A_fkey" FOREIGN KEY ("A") REFERENCES "Job"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_JobToModel" ADD CONSTRAINT "_JobToModel_B_fkey" FOREIGN KEY ("B") REFERENCES "Model"("userId") ON DELETE CASCADE ON UPDATE CASCADE;

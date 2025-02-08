/*
  Warnings:

  - You are about to drop the `_JobToModel` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_JobToModel" DROP CONSTRAINT "_JobToModel_A_fkey";

-- DropForeignKey
ALTER TABLE "_JobToModel" DROP CONSTRAINT "_JobToModel_B_fkey";

-- AlterTable
ALTER TABLE "Model" ADD COLUMN     "jobId" TEXT;

-- DropTable
DROP TABLE "_JobToModel";

-- CreateTable
CREATE TABLE "LikeJob" (
    "id" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LikeJob_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LikeJob_jobId_modelId_key" ON "LikeJob"("jobId", "modelId");

-- AddForeignKey
ALTER TABLE "Model" ADD CONSTRAINT "Model_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LikeJob" ADD CONSTRAINT "LikeJob_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LikeJob" ADD CONSTRAINT "LikeJob_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

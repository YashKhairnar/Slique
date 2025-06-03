/*
  Warnings:

  - You are about to drop the `Review` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "FK_Review_For_Client";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "FK_Review_For_Model";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "FK_Review_From_Client";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "FK_Review_From_Model";

-- DropTable
DROP TABLE "Review";

-- DropEnum
DROP TYPE "ReviewerType";

-- CreateTable
CREATE TABLE "ModelReview" (
    "id" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ModelReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClientReview" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClientReview_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ModelReview_modelId_clientId_key" ON "ModelReview"("modelId", "clientId");

-- CreateIndex
CREATE UNIQUE INDEX "ClientReview_clientId_modelId_key" ON "ClientReview"("clientId", "modelId");

-- AddForeignKey
ALTER TABLE "ModelReview" ADD CONSTRAINT "ModelReview_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModelReview" ADD CONSTRAINT "ModelReview_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClientReview" ADD CONSTRAINT "ClientReview_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClientReview" ADD CONSTRAINT "ClientReview_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- CreateEnum
CREATE TYPE "ReviewerType" AS ENUM ('CLIENT', 'MODEL');

-- CreateTable
CREATE TABLE "Review" (
    "id" TEXT NOT NULL,
    "fromId" TEXT NOT NULL,
    "forId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "reviewerType" "ReviewerType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "FK_Review_From_Client" FOREIGN KEY ("fromId") REFERENCES "Client"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "FK_Review_For_Client" FOREIGN KEY ("forId") REFERENCES "Client"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "FK_Review_From_Model" FOREIGN KEY ("fromId") REFERENCES "Model"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "FK_Review_For_Model" FOREIGN KEY ("forId") REFERENCES "Model"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

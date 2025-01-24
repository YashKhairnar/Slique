-- CreateEnum
CREATE TYPE "JobStatus" AS ENUM ('OPEN', 'CLOSED', 'IN_PROGRESS');

-- CreateTable
CREATE TABLE "Job" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "budget" DOUBLE PRECISION NOT NULL,
    "status" "JobStatus" NOT NULL,
    "recruits" INTEGER NOT NULL,
    "applicants" INTEGER NOT NULL,
    "deadline" TIMESTAMP(3) NOT NULL,
    "hours" INTEGER NOT NULL,
    "expected_shooting_data_range" TIMESTAMP(3) NOT NULL,
    "contentType" TEXT NOT NULL,
    "shootingType" TEXT NOT NULL,
    "modelsRequired" INTEGER NOT NULL,
    "scope" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "exposure" BOOLEAN NOT NULL,
    "additionalInfo" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

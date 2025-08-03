/*
  Warnings:

  - You are about to drop the column `schoolYearId` on the `semesters` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `semesters` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[code]` on the table `semesters` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `schoolYearId` to the `subjects` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "semesters" DROP CONSTRAINT "semesters_schoolYearId_fkey";

-- DropIndex
DROP INDEX "semesters_code_schoolYearId_key";

-- AlterTable
ALTER TABLE "semesters" DROP COLUMN "schoolYearId";

-- AlterTable
ALTER TABLE "subjects" ADD COLUMN     "schoolYearId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "school_year_semesters" (
    "id" TEXT NOT NULL,
    "schoolYearId" TEXT NOT NULL,
    "semesterId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "school_year_semesters_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "school_year_semesters_schoolYearId_semesterId_key" ON "school_year_semesters"("schoolYearId", "semesterId");

-- CreateIndex
CREATE UNIQUE INDEX "semesters_name_key" ON "semesters"("name");

-- CreateIndex
CREATE UNIQUE INDEX "semesters_code_key" ON "semesters"("code");

-- AddForeignKey
ALTER TABLE "school_year_semesters" ADD CONSTRAINT "school_year_semesters_schoolYearId_fkey" FOREIGN KEY ("schoolYearId") REFERENCES "school_years"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "school_year_semesters" ADD CONSTRAINT "school_year_semesters_semesterId_fkey" FOREIGN KEY ("semesterId") REFERENCES "semesters"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_schoolYearId_fkey" FOREIGN KEY ("schoolYearId") REFERENCES "school_years"("id") ON DELETE CASCADE ON UPDATE CASCADE;

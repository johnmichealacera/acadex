/*
  Warnings:

  - You are about to drop the column `schoolYearId` on the `subjects` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[code,schoolYearId]` on the table `semesters` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `schoolYearId` to the `semesters` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "subjects" DROP CONSTRAINT "subjects_schoolYearId_fkey";

-- DropIndex
DROP INDEX "semesters_code_key";

-- DropIndex
DROP INDEX "semesters_name_key";

-- AlterTable
ALTER TABLE "semesters" ADD COLUMN     "schoolYearId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "subjects" DROP COLUMN "schoolYearId";

-- CreateIndex
CREATE UNIQUE INDEX "semesters_code_schoolYearId_key" ON "semesters"("code", "schoolYearId");

-- AddForeignKey
ALTER TABLE "semesters" ADD CONSTRAINT "semesters_schoolYearId_fkey" FOREIGN KEY ("schoolYearId") REFERENCES "school_years"("id") ON DELETE CASCADE ON UPDATE CASCADE;

/*
  Warnings:

  - The primary key for the `grades` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `average` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `finals` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `midterms` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `prefinals` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `prelims` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `studentId` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `subjectId` on the `grades` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `grades` table. All the data in the column will be lost.
  - The `id` column on the `grades` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `instructors` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `instructors` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `instructors` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `instructors` table. All the data in the column will be lost.
  - The `id` column on the `instructors` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `email` on the `instructors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `firstName` on the `instructors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `lastName` on the `instructors` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - The primary key for the `school_years` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `school_years` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `school_years` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `school_years` table. All the data in the column will be lost.
  - The `id` column on the `school_years` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `name` on the `school_years` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(20)`.
  - The primary key for the `semesters` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `code` on the `semesters` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `semesters` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `semesters` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `semesters` table. All the data in the column will be lost.
  - The `id` column on the `semesters` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `name` on the `semesters` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - The primary key for the `students` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `subjectId` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `students` table. All the data in the column will be lost.
  - The `id` column on the `students` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `studentId` on the `students` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(20)`.
  - You are about to alter the column `firstName` on the `students` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `lastName` on the `students` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `email` on the `students` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - The primary key for the `subjects` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `subjects` table. All the data in the column will be lost.
  - You are about to drop the column `instructorId` on the `subjects` table. All the data in the column will be lost.
  - You are about to drop the column `schedule` on the `subjects` table. All the data in the column will be lost.
  - You are about to drop the column `schoolYearId` on the `subjects` table. All the data in the column will be lost.
  - You are about to drop the column `sectionCode` on the `subjects` table. All the data in the column will be lost.
  - You are about to drop the column `semesterId` on the `subjects` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `subjects` table. All the data in the column will be lost.
  - The `id` column on the `subjects` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `name` on the `subjects` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to drop the `school_year_semesters` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[email]` on the table `students` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[code]` on the table `subjects` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `enrollmentId` to the `grades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `schoolYearId` to the `semesters` table without a default value. This is not possible if the table is not empty.
  - Added the required column `code` to the `subjects` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "grades" DROP CONSTRAINT "grades_studentId_fkey";

-- DropForeignKey
ALTER TABLE "grades" DROP CONSTRAINT "grades_subjectId_fkey";

-- DropForeignKey
ALTER TABLE "school_year_semesters" DROP CONSTRAINT "school_year_semesters_schoolYearId_fkey";

-- DropForeignKey
ALTER TABLE "school_year_semesters" DROP CONSTRAINT "school_year_semesters_semesterId_fkey";

-- DropForeignKey
ALTER TABLE "students" DROP CONSTRAINT "students_subjectId_fkey";

-- DropForeignKey
ALTER TABLE "subjects" DROP CONSTRAINT "subjects_instructorId_fkey";

-- DropForeignKey
ALTER TABLE "subjects" DROP CONSTRAINT "subjects_schoolYearId_fkey";

-- DropForeignKey
ALTER TABLE "subjects" DROP CONSTRAINT "subjects_semesterId_fkey";

-- DropIndex
DROP INDEX "grades_studentId_subjectId_key";

-- DropIndex
DROP INDEX "school_years_name_key";

-- DropIndex
DROP INDEX "semesters_code_key";

-- DropIndex
DROP INDEX "semesters_name_key";

-- AlterTable
ALTER TABLE "grades" DROP CONSTRAINT "grades_pkey",
DROP COLUMN "average",
DROP COLUMN "createdAt",
DROP COLUMN "finals",
DROP COLUMN "midterms",
DROP COLUMN "prefinals",
DROP COLUMN "prelims",
DROP COLUMN "studentId",
DROP COLUMN "subjectId",
DROP COLUMN "updatedAt",
ADD COLUMN     "enrollmentId" INTEGER NOT NULL,
ADD COLUMN     "grade" DECIMAL(5,2),
ADD COLUMN     "remarks" VARCHAR(50),
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "grades_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "instructors" DROP CONSTRAINT "instructors_pkey",
DROP COLUMN "createdAt",
DROP COLUMN "password",
DROP COLUMN "updatedAt",
ADD COLUMN     "contactNumber" VARCHAR(20),
ADD COLUMN     "department" VARCHAR(100),
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "email" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "firstName" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "lastName" SET DATA TYPE VARCHAR(100),
ADD CONSTRAINT "instructors_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "school_years" DROP CONSTRAINT "school_years_pkey",
DROP COLUMN "createdAt",
DROP COLUMN "isActive",
DROP COLUMN "updatedAt",
ADD COLUMN     "endDate" DATE,
ADD COLUMN     "startDate" DATE,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "name" SET DATA TYPE VARCHAR(20),
ADD CONSTRAINT "school_years_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "semesters" DROP CONSTRAINT "semesters_pkey",
DROP COLUMN "code",
DROP COLUMN "createdAt",
DROP COLUMN "isActive",
DROP COLUMN "updatedAt",
ADD COLUMN     "endDate" DATE,
ADD COLUMN     "schoolYearId" INTEGER NOT NULL,
ADD COLUMN     "startDate" DATE,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "name" SET DATA TYPE VARCHAR(50),
ADD CONSTRAINT "semesters_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "students" DROP CONSTRAINT "students_pkey",
DROP COLUMN "createdAt",
DROP COLUMN "subjectId",
DROP COLUMN "updatedAt",
ADD COLUMN     "birthdate" DATE,
ADD COLUMN     "gender" VARCHAR(10),
ADD COLUMN     "section" VARCHAR(20),
ADD COLUMN     "yearLevel" INTEGER,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "studentId" SET DATA TYPE VARCHAR(20),
ALTER COLUMN "firstName" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "lastName" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "email" SET DATA TYPE VARCHAR(150),
ADD CONSTRAINT "students_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "subjects" DROP CONSTRAINT "subjects_pkey",
DROP COLUMN "createdAt",
DROP COLUMN "instructorId",
DROP COLUMN "schedule",
DROP COLUMN "schoolYearId",
DROP COLUMN "sectionCode",
DROP COLUMN "semesterId",
DROP COLUMN "updatedAt",
ADD COLUMN     "code" VARCHAR(20) NOT NULL,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "units" INTEGER NOT NULL DEFAULT 3,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "name" SET DATA TYPE VARCHAR(100),
ADD CONSTRAINT "subjects_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "school_year_semesters";

-- CreateTable
CREATE TABLE "classes" (
    "id" SERIAL NOT NULL,
    "subjectId" INTEGER NOT NULL,
    "semesterId" INTEGER NOT NULL,
    "instructorId" INTEGER,
    "schedule" VARCHAR(100),
    "room" VARCHAR(50),

    CONSTRAINT "classes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enrollments" (
    "id" SERIAL NOT NULL,
    "studentId" INTEGER NOT NULL,
    "classId" INTEGER NOT NULL,
    "enrolledAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "enrollments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "students_email_key" ON "students"("email");

-- CreateIndex
CREATE UNIQUE INDEX "subjects_code_key" ON "subjects"("code");

-- AddForeignKey
ALTER TABLE "semesters" ADD CONSTRAINT "semesters_schoolYearId_fkey" FOREIGN KEY ("schoolYearId") REFERENCES "school_years"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classes" ADD CONSTRAINT "classes_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "subjects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classes" ADD CONSTRAINT "classes_semesterId_fkey" FOREIGN KEY ("semesterId") REFERENCES "semesters"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classes" ADD CONSTRAINT "classes_instructorId_fkey" FOREIGN KEY ("instructorId") REFERENCES "instructors"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_classId_fkey" FOREIGN KEY ("classId") REFERENCES "classes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "grades" ADD CONSTRAINT "grades_enrollmentId_fkey" FOREIGN KEY ("enrollmentId") REFERENCES "enrollments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

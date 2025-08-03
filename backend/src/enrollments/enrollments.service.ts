import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async updateGrade(enrollmentId: number, updateGradeDto: { grade: number; remarks: string }) {
    // Check if grade already exists
    const existingGrade = await this.prisma.grade.findFirst({
      where: { enrollmentId },
    });

    if (existingGrade) {
      // Update existing grade
      return this.prisma.grade.update({
        where: { id: existingGrade.id },
        data: {
          grade: updateGradeDto.grade,
          remarks: updateGradeDto.remarks,
        },
      });
    } else {
      // Create new grade
      return this.prisma.grade.create({
        data: {
          enrollmentId,
          grade: updateGradeDto.grade,
          remarks: updateGradeDto.remarks,
        },
      });
    }
  }
} 
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ClassesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.class.findMany({
      include: {
        subject: true,
        semester: {
          include: {
            schoolYear: true,
          },
        },
        instructor: true,
        _count: {
          select: { enrollments: true },
        },
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.class.findUnique({
      where: { id },
      include: {
        subject: true,
        semester: {
          include: {
            schoolYear: true,
          },
        },
        instructor: true,
        enrollments: {
          include: {
            student: true,
            grades: true,
          },
        },
      },
    });
  }

  async findEnrollments(classId: number) {
    return this.prisma.enrollment.findMany({
      where: { classId },
      include: {
        student: true,
        grades: true,
      },
      orderBy: { student: { lastName: 'asc' } },
    });
  }
} 
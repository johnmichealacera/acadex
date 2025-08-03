import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SemestersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.semester.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findActive() {
    // For now, return the first semester
    return this.prisma.semester.findFirst({
      orderBy: { name: 'asc' },
    });
  }

  async findBySchoolYear(schoolYearName: string) {
    return this.prisma.semester.findMany({
      where: {
        schoolYear: {
          name: schoolYearName
        }
      },
      include: {
        schoolYear: true,
      },
      orderBy: { name: 'asc' },
    });
  }
} 
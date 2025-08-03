import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SchoolYearsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.schoolYear.findMany({
      orderBy: { name: 'desc' },
    });
  }

  async findActive() {
    // For now, return the most recent school year
    return this.prisma.schoolYear.findFirst({
      orderBy: { name: 'desc' },
    });
  }
} 
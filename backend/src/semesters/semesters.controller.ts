import { Controller, Get, UseGuards, Param } from '@nestjs/common';
import { SemestersService } from './semesters.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('semesters')
@UseGuards(JwtAuthGuard)
export class SemestersController {
  constructor(private semestersService: SemestersService) {}

  @Get()
  async findAll() {
    return this.semestersService.findAll();
  }

  @Get('active')
  async findActive() {
    return this.semestersService.findActive();
  }

  @Get('school-year/:schoolYearName')
  async findBySchoolYear(@Param('schoolYearName') schoolYearName: string) {
    return this.semestersService.findBySchoolYear(schoolYearName);
  }
} 
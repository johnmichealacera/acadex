import { Controller, Get, UseGuards } from '@nestjs/common';
import { SchoolYearsService } from './school-years.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('school-years')
@UseGuards(JwtAuthGuard)
export class SchoolYearsController {
  constructor(private schoolYearsService: SchoolYearsService) {}

  @Get()
  async findAll() {
    return this.schoolYearsService.findAll();
  }

  @Get('active')
  async findActive() {
    return this.schoolYearsService.findActive();
  }
} 
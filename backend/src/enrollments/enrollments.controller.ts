import { Controller, Put, Param, Body, UseGuards } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('enrollments')
// @UseGuards(JwtAuthGuard)
export class EnrollmentsController {
  constructor(private enrollmentsService: EnrollmentsService) {}

  @Put(':id/grade')
  async updateGrade(
    @Param('id') id: string,
    @Body() updateGradeDto: { grade: number; remarks: string },
  ) {
    return this.enrollmentsService.updateGrade(+id, updateGradeDto);
  }
} 
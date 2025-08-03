import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ClassesService } from './classes.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('classes')
// @UseGuards(JwtAuthGuard)
export class ClassesController {
  constructor(private classesService: ClassesService) {}

  @Get()
  async findAll() {
    return this.classesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.classesService.findOne(+id);
  }

  @Get(':id/enrollments')
  async findEnrollments(@Param('id') id: string) {
    return this.classesService.findEnrollments(+id);
  }
} 
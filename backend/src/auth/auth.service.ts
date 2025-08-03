import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    // For demo purposes, we'll use a hardcoded instructor
    // In a real application, you would validate against the database
    const demoInstructor = {
      id: 1,
      email: 'john.doe@school.edu',
      firstName: 'John',
      lastName: 'Doe',
      department: 'Computer Science',
    };

    if (email === demoInstructor.email && password === 'password123') {
      return demoInstructor;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async findInstructorById(id: number) {
    return this.prisma.instructor.findUnique({
      where: { id },
    });
  }
} 
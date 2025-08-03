import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class CreateGradeDto {
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsString()
  @IsNotEmpty()
  subjectId: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(100)
  prelims?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(100)
  midterms?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(100)
  prefinals?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(100)
  finals?: number;
} 
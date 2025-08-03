import { PrismaService } from '../prisma/prisma.service';
export declare class EnrollmentsService {
    private prisma;
    constructor(prisma: PrismaService);
    updateGrade(enrollmentId: number, updateGradeDto: {
        grade: number;
        remarks: string;
    }): Promise<{
        id: number;
        enrollmentId: number;
        grade: import("@prisma/client/runtime/library").Decimal | null;
        remarks: string | null;
    }>;
}

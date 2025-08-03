import { EnrollmentsService } from './enrollments.service';
export declare class EnrollmentsController {
    private enrollmentsService;
    constructor(enrollmentsService: EnrollmentsService);
    updateGrade(id: string, updateGradeDto: {
        grade: number;
        remarks: string;
    }): Promise<{
        id: number;
        enrollmentId: number;
        grade: import("@prisma/client/runtime/library").Decimal | null;
        remarks: string | null;
    }>;
}

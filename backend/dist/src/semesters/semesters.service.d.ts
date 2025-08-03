import { PrismaService } from '../prisma/prisma.service';
export declare class SemestersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: number;
        name: string;
        startDate: Date | null;
        endDate: Date | null;
        schoolYearId: number;
    }[]>;
    findActive(): Promise<{
        id: number;
        name: string;
        startDate: Date | null;
        endDate: Date | null;
        schoolYearId: number;
    }>;
    findBySchoolYear(schoolYearName: string): Promise<({
        schoolYear: {
            id: number;
            name: string;
            startDate: Date | null;
            endDate: Date | null;
        };
    } & {
        id: number;
        name: string;
        startDate: Date | null;
        endDate: Date | null;
        schoolYearId: number;
    })[]>;
}

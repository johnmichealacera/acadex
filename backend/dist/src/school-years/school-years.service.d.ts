import { PrismaService } from '../prisma/prisma.service';
export declare class SchoolYearsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: number;
        name: string;
        startDate: Date | null;
        endDate: Date | null;
    }[]>;
    findActive(): Promise<{
        id: number;
        name: string;
        startDate: Date | null;
        endDate: Date | null;
    }>;
}

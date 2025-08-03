import { SemestersService } from './semesters.service';
export declare class SemestersController {
    private semestersService;
    constructor(semestersService: SemestersService);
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

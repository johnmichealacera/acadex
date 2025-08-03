import { SchoolYearsService } from './school-years.service';
export declare class SchoolYearsController {
    private schoolYearsService;
    constructor(schoolYearsService: SchoolYearsService);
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

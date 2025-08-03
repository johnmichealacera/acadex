import { ClassesService } from './classes.service';
export declare class ClassesController {
    private classesService;
    constructor(classesService: ClassesService);
    findAll(): Promise<({
        semester: {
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
        };
        instructor: {
            id: number;
            email: string;
            firstName: string;
            lastName: string;
            contactNumber: string | null;
            department: string | null;
        };
        subject: {
            id: number;
            name: string;
            code: string;
            description: string | null;
            units: number;
        };
        _count: {
            enrollments: number;
        };
    } & {
        id: number;
        subjectId: number;
        semesterId: number;
        instructorId: number | null;
        schedule: string | null;
        room: string | null;
    })[]>;
    findOne(id: string): Promise<{
        semester: {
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
        };
        instructor: {
            id: number;
            email: string;
            firstName: string;
            lastName: string;
            contactNumber: string | null;
            department: string | null;
        };
        subject: {
            id: number;
            name: string;
            code: string;
            description: string | null;
            units: number;
        };
        enrollments: ({
            student: {
                id: number;
                email: string | null;
                firstName: string;
                lastName: string;
                studentId: string;
                birthdate: Date | null;
                gender: string | null;
                yearLevel: number | null;
                section: string | null;
            };
            grades: {
                id: number;
                enrollmentId: number;
                grade: import("@prisma/client/runtime/library").Decimal | null;
                remarks: string | null;
            }[];
        } & {
            id: number;
            studentId: number;
            classId: number;
            enrolledAt: Date;
        })[];
    } & {
        id: number;
        subjectId: number;
        semesterId: number;
        instructorId: number | null;
        schedule: string | null;
        room: string | null;
    }>;
    findEnrollments(id: string): Promise<({
        student: {
            id: number;
            email: string | null;
            firstName: string;
            lastName: string;
            studentId: string;
            birthdate: Date | null;
            gender: string | null;
            yearLevel: number | null;
            section: string | null;
        };
        grades: {
            id: number;
            enrollmentId: number;
            grade: import("@prisma/client/runtime/library").Decimal | null;
            remarks: string | null;
        }[];
    } & {
        id: number;
        studentId: number;
        classId: number;
        enrolledAt: Date;
    })[]>;
}

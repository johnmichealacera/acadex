"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const schoolYears = await Promise.all([
        prisma.schoolYear.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                name: '2023-2024',
                startDate: new Date('2023-06-01'),
                endDate: new Date('2024-03-31'),
            },
        }),
        prisma.schoolYear.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                name: '2024-2025',
                startDate: new Date('2024-06-01'),
                endDate: new Date('2025-03-31'),
            },
        }),
    ]);
    const [schoolYear2023, schoolYear2024] = schoolYears;
    const semesters = await Promise.all([
        prisma.semester.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                schoolYearId: schoolYear2023.id,
                name: '1st Semester',
                startDate: new Date('2023-06-01'),
                endDate: new Date('2023-10-31'),
            },
        }),
        prisma.semester.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                schoolYearId: schoolYear2023.id,
                name: '2nd Semester',
                startDate: new Date('2023-11-01'),
                endDate: new Date('2024-03-31'),
            },
        }),
        prisma.semester.upsert({
            where: { id: 3 },
            update: {},
            create: {
                id: 3,
                schoolYearId: schoolYear2024.id,
                name: '1st Semester',
                startDate: new Date('2024-06-01'),
                endDate: new Date('2024-10-31'),
            },
        }),
        prisma.semester.upsert({
            where: { id: 4 },
            update: {},
            create: {
                id: 4,
                schoolYearId: schoolYear2024.id,
                name: '2nd Semester',
                startDate: new Date('2024-11-01'),
                endDate: new Date('2025-03-31'),
            },
        }),
    ]);
    const [semester1_2023, semester2_2023, semester1_2024, semester2_2024] = semesters;
    const instructors = await Promise.all([
        prisma.instructor.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@school.edu',
                contactNumber: '+1234567890',
                department: 'Computer Science',
            },
        }),
        prisma.instructor.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@school.edu',
                contactNumber: '+1234567891',
                department: 'Mathematics',
            },
        }),
    ]);
    const [instructor1, instructor2] = instructors;
    const subjects = await Promise.all([
        prisma.subject.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                code: 'CS101',
                name: 'Introduction to Computer Science',
                description: 'Basic concepts of computer science and programming',
                units: 3,
            },
        }),
        prisma.subject.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                code: 'MATH101',
                name: 'Calculus 1',
                description: 'Introduction to calculus concepts',
                units: 4,
            },
        }),
        prisma.subject.upsert({
            where: { id: 3 },
            update: {},
            create: {
                id: 3,
                code: 'CS201',
                name: 'Data Structures',
                description: 'Advanced programming and data structures',
                units: 3,
            },
        }),
        prisma.subject.upsert({
            where: { id: 4 },
            update: {},
            create: {
                id: 4,
                code: 'MATH201',
                name: 'Linear Algebra',
                description: 'Linear algebra and matrix operations',
                units: 3,
            },
        }),
    ]);
    const [subject1, subject2, subject3, subject4] = subjects;
    const classes = await Promise.all([
        prisma.class.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                subjectId: subject1.id,
                semesterId: semester1_2023.id,
                instructorId: instructor1.id,
                schedule: 'MWF 8:00-9:00 AM',
                room: 'Room 101',
            },
        }),
        prisma.class.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                subjectId: subject2.id,
                semesterId: semester1_2023.id,
                instructorId: instructor2.id,
                schedule: 'TTH 9:00-10:30 AM',
                room: 'Room 102',
            },
        }),
        prisma.class.upsert({
            where: { id: 3 },
            update: {},
            create: {
                id: 3,
                subjectId: subject3.id,
                semesterId: semester2_2023.id,
                instructorId: instructor1.id,
                schedule: 'MWF 10:00-11:00 AM',
                room: 'Room 103',
            },
        }),
        prisma.class.upsert({
            where: { id: 4 },
            update: {},
            create: {
                id: 4,
                subjectId: subject1.id,
                semesterId: semester1_2024.id,
                instructorId: instructor1.id,
                schedule: 'MWF 8:00-9:00 AM',
                room: 'Room 101',
            },
        }),
        prisma.class.upsert({
            where: { id: 5 },
            update: {},
            create: {
                id: 5,
                subjectId: subject4.id,
                semesterId: semester1_2024.id,
                instructorId: instructor2.id,
                schedule: 'TTH 2:00-3:30 PM',
                room: 'Room 104',
            },
        }),
    ]);
    const [class1, class2, class3, class4, class5] = classes;
    const students = await Promise.all([
        prisma.student.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                studentId: '2023-0001',
                firstName: 'Alice',
                lastName: 'Johnson',
                email: 'alice.johnson@student.edu',
                birthdate: new Date('2005-03-15'),
                gender: 'Female',
                yearLevel: 1,
                section: 'A',
            },
        }),
        prisma.student.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                studentId: '2023-0002',
                firstName: 'Bob',
                lastName: 'Smith',
                email: 'bob.smith@student.edu',
                birthdate: new Date('2005-07-22'),
                gender: 'Male',
                yearLevel: 1,
                section: 'A',
            },
        }),
        prisma.student.upsert({
            where: { id: 3 },
            update: {},
            create: {
                id: 3,
                studentId: '2023-0003',
                firstName: 'Carol',
                lastName: 'Williams',
                email: 'carol.williams@student.edu',
                birthdate: new Date('2004-11-08'),
                gender: 'Female',
                yearLevel: 2,
                section: 'B',
            },
        }),
    ]);
    const [student1, student2, student3] = students;
    const enrollments = await Promise.all([
        prisma.enrollment.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                studentId: student1.id,
                classId: class1.id,
                enrolledAt: new Date('2023-06-01'),
            },
        }),
        prisma.enrollment.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                studentId: student1.id,
                classId: class2.id,
                enrolledAt: new Date('2023-06-01'),
            },
        }),
        prisma.enrollment.upsert({
            where: { id: 3 },
            update: {},
            create: {
                id: 3,
                studentId: student2.id,
                classId: class1.id,
                enrolledAt: new Date('2023-06-01'),
            },
        }),
        prisma.enrollment.upsert({
            where: { id: 4 },
            update: {},
            create: {
                id: 4,
                studentId: student3.id,
                classId: class3.id,
                enrolledAt: new Date('2023-11-01'),
            },
        }),
    ]);
    const [enrollment1, enrollment2, enrollment3, enrollment4] = enrollments;
    const grades = await Promise.all([
        prisma.grade.upsert({
            where: { id: 1 },
            update: {},
            create: {
                id: 1,
                enrollmentId: enrollment1.id,
                grade: 85.5,
                remarks: 'Passed',
            },
        }),
        prisma.grade.upsert({
            where: { id: 2 },
            update: {},
            create: {
                id: 2,
                enrollmentId: enrollment2.id,
                grade: 92.0,
                remarks: 'Passed',
            },
        }),
        prisma.grade.upsert({
            where: { id: 3 },
            update: {},
            create: {
                id: 3,
                enrollmentId: enrollment3.id,
                grade: 78.5,
                remarks: 'Passed',
            },
        }),
        prisma.grade.upsert({
            where: { id: 4 },
            update: {},
            create: {
                id: 4,
                enrollmentId: enrollment4.id,
                grade: 88.0,
                remarks: 'Passed',
            },
        }),
    ]);
    console.log('Database seeded successfully!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map
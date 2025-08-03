import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

interface SchoolYear {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
}

interface Semester {
  id: number;
  schoolYearId: number;
  name: string;
  startDate: string;
  endDate: string;
  schoolYear: SchoolYear;
}

interface Instructor {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  contactNumber?: string;
  department?: string;
}

interface Subject {
  id: number;
  code: string;
  name: string;
  description?: string;
  units: number;
}

interface Student {
  id: number;
  studentId: string;
  firstName: string;
  lastName: string;
  email?: string;
  birthdate?: string;
  gender?: string;
  yearLevel?: number;
  section?: string;
}

interface Class {
  id: number;
  subjectId: number;
  semesterId: number;
  instructorId?: number;
  schedule?: string;
  room?: string;
  subject: Subject;
  semester: Semester;
  instructor?: Instructor;
}

interface Enrollment {
  id: number;
  studentId: number;
  classId: number;
  enrolledAt: string;
  student: Student;
  grades: Grade[];
}

interface Grade {
  id: number;
  enrollmentId: number;
  grade?: number;
  remarks?: string;
}

interface ClassViewProps {
  classItem: Class;
  onClassUpdate: () => void;
}

const ClassView: React.FC<ClassViewProps> = ({ classItem, onClassUpdate }) => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrollments = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:3001/classes/${classItem.id}/enrollments`);
      setEnrollments(response.data);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    } finally {
      setLoading(false);
    }
  }, [classItem.id]);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  const updateGrade = async (enrollmentId: number, grade: number, remarks: string) => {
    try {
      await axios.put(`http://localhost:3001/enrollments/${enrollmentId}/grade`, {
        grade,
        remarks,
      });
      fetchEnrollments();
    } catch (error) {
      console.error('Error updating grade:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-lg">Loading class details...</div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Class Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {classItem.subject.code}: {classItem.subject.name}
            </h1>
            <p className="text-gray-600 mt-1">
              {classItem.semester.name} • {classItem.semester.schoolYear.name}
            </p>
            <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
              <span>Units: {classItem.subject.units}</span>
              {classItem.schedule && <span>Schedule: {classItem.schedule}</span>}
              {classItem.room && <span>Room: {classItem.room}</span>}
            </div>
          </div>
          <div className="text-right">
            {classItem.instructor && (
              <div>
                <p className="text-sm text-gray-500">Instructor</p>
                <p className="font-medium">
                  {classItem.instructor.firstName} {classItem.instructor.lastName}
                </p>
                <p className="text-sm text-gray-500">{classItem.instructor.department}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Students and Grades */}
      <div className="flex-1 p-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Enrolled Students ({enrollments.length})
            </h2>
          </div>
          
          {enrollments.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
              <p className="text-lg font-medium">No students enrolled</p>
              <p className="text-sm">Students will appear here once they enroll in this class</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Year Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Grade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Remarks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {enrollments.map((enrollment) => {
                    const grade = enrollment.grades[0];
                    return (
                      <tr key={enrollment.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                <span className="text-sm font-medium text-indigo-600">
                                  {enrollment.student.firstName[0]}{enrollment.student.lastName[0]}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {enrollment.student.firstName} {enrollment.student.lastName}
                              </div>
                              <div className="text-sm text-gray-500">
                                {enrollment.student.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {enrollment.student.studentId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          Year {enrollment.student.yearLevel} - {enrollment.student.section}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            defaultValue={grade?.grade || ''}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="Grade"
                            onBlur={(e) => {
                              const value = parseFloat(e.target.value);
                              if (!isNaN(value)) {
                                updateGrade(enrollment.id, value, grade?.remarks || '');
                              }
                            }}
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            defaultValue={grade?.remarks || ''}
                            className="px-2 py-1 border border-gray-300 rounded text-sm"
                            onChange={(e) => {
                              updateGrade(enrollment.id, grade?.grade || 0, e.target.value);
                            }}
                          >
                            <option value="">Select</option>
                            <option value="Passed">Passed</option>
                            <option value="Failed">Failed</option>
                            <option value="Incomplete">Incomplete</option>
                            <option value="Withdrawn">Withdrawn</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <button className="text-indigo-600 hover:text-indigo-900">
                            View Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassView; 
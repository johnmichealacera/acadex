import React, { useEffect, useState } from 'react';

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
  _count: {
    enrollments: number;
  };
}

interface SchoolYearViewProps {
  schoolYear: string;
  classes: Class[];
  onClassSelect: (classItem: Class) => void;
  semesters: Semester[];
}

const SchoolYearView: React.FC<SchoolYearViewProps> = ({ schoolYear, classes, onClassSelect, semesters }) => {
  const [selectedSemester, setSelectedSemester] = useState<Semester | null>(null);
  const [semesterClasses, setSemesterClasses] = useState<Class[]>([]);

  // Filter classes for the selected school year
  const schoolYearClasses = classes.filter(cls => cls.semester.schoolYear.name === schoolYear);

  // Set default semester to the first available one
  useEffect(() => {
    if (semesters.length > 0 && !selectedSemester) {
      setSelectedSemester(semesters[0]);
    }
  }, [semesters, selectedSemester]);

  // Filter classes for the selected semester
  useEffect(() => {
    if (selectedSemester) {
      const filtered = schoolYearClasses.filter(cls => cls.semester.id === selectedSemester.id);
      setSemesterClasses(filtered);
    }
  }, [selectedSemester, schoolYearClasses]);

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white shadow-sm border-b border-gray-200 p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">School Year {schoolYear}</h1>
            <p className="text-gray-600 mt-1">Select semester and class to view students</p>
          </div>
        </div>
        
        {/* Semester Selection */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Semester ({semesters.length} available)
          </label>
          {semesters.length === 0 ? (
            <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-md">
              No semesters found for this school year. Available classes: {schoolYearClasses.length}
            </div>
          ) : (
            <div className="flex space-x-2">
              {semesters.map((semester) => (
                <button
                  key={semester.id}
                  onClick={() => setSelectedSemester(semester)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedSemester?.id === semester.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {semester.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 p-6">
        {semesterClasses.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <p className="text-lg font-medium">No classes found</p>
              <p className="text-sm">No classes are offered for {selectedSemester?.name || 'selected semester'} in {schoolYear}</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {semesterClasses.map((classItem) => (
              <div
                key={classItem.id}
                onClick={() => onClassSelect(classItem)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {classItem.subject.code}: {classItem.subject.name}
                    </h3>
                    <p className="text-sm text-indigo-600 font-medium">
                      {classItem.semester.name} • {classItem.subject.units} units
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {classItem._count.enrollments} students
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {classItem.schedule && (
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {classItem.schedule}
                    </div>
                  )}
                  {classItem.room && (
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {classItem.room}
                    </div>
                  )}
                  {classItem.instructor && (
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {classItem.instructor.firstName} {classItem.instructor.lastName}
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors">
                    View Students & Grades
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolYearView; 
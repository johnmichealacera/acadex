import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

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

interface SidebarProps {
  classes: Class[];
  selectedClass: Class | null;
  onClassSelect: (classItem: Class) => void;
  onLogout: () => void;
  user: User | null;
  currentView: 'dashboard' | 'classes';
  onViewChange: (view: 'dashboard' | 'classes') => void;
  selectedSchoolYear: string;
  onSchoolYearSelect: (schoolYear: string) => void;
  onSemestersUpdate?: (semesters: Semester[]) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  classes,
  selectedClass,
  onClassSelect,
  onLogout,
  user,
  currentView,
  onViewChange,
  selectedSchoolYear,
  onSchoolYearSelect,
  onSemestersUpdate,
}) => {
  const [schoolYears, setSchoolYears] = useState<SchoolYear[]>([]);
  
  useEffect(() => {
    fetchSchoolYears();
  }, []);

  const fetchSchoolYears = async () => {
    try {
      const response = await axios.get('http://localhost:3001/school-years');
      setSchoolYears(response.data);
    } catch (error) {
      console.error('Error fetching school years:', error);
    }
  };

  const fetchSemestersBySchoolYear = async (schoolYearName: string) => {
    try {
      const response = await axios.get(`http://localhost:3001/semesters/school-year/${encodeURIComponent(schoolYearName)}`);
      if (onSemestersUpdate) {
        onSemestersUpdate(response.data);
      }
    } catch (error) {
      console.error('Error fetching semesters:', error);
    }
  };

  const [showSchoolYearMenu, setShowSchoolYearMenu] = useState(false);

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">School Dashboard</h1>
        {user && (
          <p className="text-sm text-gray-600 mt-1">
            {user.firstName} {user.lastName}
          </p>
        )}
      </div>

      <div className="p-4">
        <nav className="space-y-2">
          {/* Dashboard Menu Item */}
          <button
            onClick={() => onViewChange('dashboard')}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              currentView === 'dashboard'
                ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
              </svg>
              <span className="font-medium">Dashboard</span>
            </div>
          </button>

          {/* School Year Menu Item */}
          <div className="relative">
            <button
              onClick={() => setShowSchoolYearMenu(!showSchoolYearMenu)}
              className={`w-full text-left p-3 rounded-lg transition-colors ${
                currentView === 'classes'
                  ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">School Years</span>
                </div>
                <svg 
                  className={`w-4 h-4 transition-transform ${showSchoolYearMenu ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* School Years Dropdown */}
            {showSchoolYearMenu && (
              <div className="mt-2 ml-4 space-y-1">
                {schoolYears.map((schoolYear) => (
                  <button
                    key={schoolYear.id}
                    onClick={() => {
                      onSchoolYearSelect(schoolYear.name);
                      onViewChange('classes');
                      setShowSchoolYearMenu(false);
                      fetchSemestersBySchoolYear(schoolYear.name);
                    }}
                    className={`w-full text-left p-2 rounded text-sm transition-colors ${
                      selectedSchoolYear === schoolYear.name && currentView === 'classes'
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">{schoolYear.name}</div>
                    <div className="text-xs text-gray-500">
                      {classes.filter(c => c.semester.schoolYear.name === schoolYear.name).length} classes
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar; 
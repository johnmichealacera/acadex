import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from './Sidebar';
import ClassView from './ClassView';
import DashboardView from './DashboardView';
import SchoolYearView from './SchoolYearView';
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

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'classes'>('dashboard');
  const [selectedSchoolYear, setSelectedSchoolYear] = useState<string>('');
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchClasses = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:3001/classes');
      setClasses(response.data);
      if (response.data.length > 0 && !selectedClass) {
        setSelectedClass(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedClass]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  const handleClassSelect = (classItem: Class) => {
    setSelectedClass(classItem);
  };

  const handleSemestersUpdate = (newSemesters: Semester[]) => {
    setSemesters(newSemesters);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        classes={classes}
        selectedClass={selectedClass}
        onClassSelect={setSelectedClass}
        onLogout={logout}
        user={user}
        currentView={currentView}
        onViewChange={setCurrentView}
        selectedSchoolYear={selectedSchoolYear}
        onSchoolYearSelect={setSelectedSchoolYear}
        onSemestersUpdate={handleSemestersUpdate}
      />
      <div className="flex-1 overflow-auto">
        {currentView === 'dashboard' ? (
          <DashboardView classes={classes} user={user} />
        ) : currentView === 'classes' && selectedSchoolYear ? (
          <SchoolYearView 
            schoolYear={selectedSchoolYear} 
            classes={classes} 
            onClassSelect={handleClassSelect}
            semesters={semesters}
          />
        ) : selectedClass ? (
          <ClassView classItem={selectedClass} onClassUpdate={fetchClasses} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500">Select a school year to view classes</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard; 
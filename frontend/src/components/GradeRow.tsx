import React, { useState } from 'react';
import axios from 'axios';

interface Student {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email?: string;
  grades: Grade[];
}

interface Grade {
  id: string;
  prelims?: number;
  midterms?: number;
  prefinals?: number;
  finals?: number;
  average?: number;
}

interface GradeRowProps {
  student: Student;
  subjectId: string;
  onGradeUpdated: () => void;
}

const GradeRow: React.FC<GradeRowProps> = ({ student, subjectId, onGradeUpdated }) => {
  const [grades, setGrades] = useState({
    prelims: student.grades[0]?.prelims || '',
    midterms: student.grades[0]?.midterms || '',
    prefinals: student.grades[0]?.prefinals || '',
    finals: student.grades[0]?.finals || '',
  });
  const [saving, setSaving] = useState(false);

  const handleGradeChange = (field: string, value: string) => {
    setGrades(prev => ({
      ...prev,
      [field]: value === '' ? '' : parseFloat(value),
    }));
  };

  const saveGrades = async () => {
    setSaving(true);
    try {
      const gradeData = {
        studentId: student.id,
        subjectId,
        ...grades,
      };

      if (student.grades[0]?.id) {
        // Update existing grade
        await axios.put(`http://localhost:3001/grades/${student.grades[0].id}`, gradeData);
      } else {
        // Create new grade
        await axios.post('http://localhost:3001/grades', gradeData);
      }
      
      onGradeUpdated();
    } catch (error) {
      console.error('Error saving grades:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleBlur = () => {
    saveGrades();
  };

  const average = student.grades[0]?.average;

  return (
    <>
      <td className="px-6 py-4 whitespace-nowrap">
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={grades.prelims}
          onChange={(e) => handleGradeChange('prelims', e.target.value)}
          onBlur={handleBlur}
          className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
          disabled={saving}
        />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={grades.midterms}
          onChange={(e) => handleGradeChange('midterms', e.target.value)}
          onBlur={handleBlur}
          className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
          disabled={saving}
        />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={grades.prefinals}
          onChange={(e) => handleGradeChange('prefinals', e.target.value)}
          onBlur={handleBlur}
          className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
          disabled={saving}
        />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={grades.finals}
          onChange={(e) => handleGradeChange('finals', e.target.value)}
          onBlur={handleBlur}
          className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
          disabled={saving}
        />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {average ? average.toFixed(2) : '-'}
      </td>
    </>
  );
};

export default GradeRow; 
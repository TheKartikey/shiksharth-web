import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';

const AssignStudent = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const students = [
  { id: "S001", name: "Alice Johnson" },
  { id: "S002", name: "Bob Smith" },
  { id: "S003", name: "Charlie Brown" },
  { id: "S004", name: "Diana Prince" },
];

const exams = [
  { id: "E001", title: "Math Final Exam", assignedTo: [] },
  { id: "E002", title: "Science Quiz", assignedTo: [] },
];
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [examTitle, setExamTitle] = useState('');
  
  useEffect(() => {
    if (examId) {
      const exam = getExamById(examId);
      if (exam) {
        setExamTitle(exam.title);
      } else {
        navigate('/admin');
      }
    }
  }, [examId, getExamById, navigate]);
  
  const toggleStudent = (studentId) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };
  
  const selectAll = () => {
    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students.map(student => student.id));
    }
  };
  
  const handleAssign = () => {
    if (selectedStudents.length === 0) {
      alert('Please select at least one student');
      return;
    }
    
    if (examId) {
      assignExam(examId, selectedStudents);
      navigate('/admin');
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate('/admin')}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Dashboard
      </button>
      
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Assign Exam: {examTitle}
        </h2>
        
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-800">Select Students</h3>
            <button
              type="button"
              onClick={selectAll}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              {selectedStudents.length === students.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          
          {students.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-500">No students available.</p>
            </div>
          ) : (
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="relative px-7 py-3.5">
                      <span className="sr-only">Select</span>
                    </th>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">
                      Student ID
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Name
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {students.map((student) => (
                    <tr 
                      key={student.id} 
                      className={`${selectedStudents.includes(student.id) ? 'bg-blue-50' : ''} hover:bg-gray-50`}
                      onClick={() => toggleStudent(student.id)}
                    >
                      <td className="relative px-7 py-4">
                        <div className="flex h-5 items-center">
                          <input
                            type="checkbox"
                            checked={selectedStudents.includes(student.id)}
                            onChange={() => {}}
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">
                        {student.id}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {student.name}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition duration-150 ease-in-out flex items-center"
          >
            <X className="w-4 h-4 mr-1" />
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAssign}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition duration-150 ease-in-out flex items-center"
            disabled={selectedStudents.length === 0}
          >
            <Check className="w-4 h-4 mr-1" />
            Assign Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignStudent;
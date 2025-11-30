import React from 'react';
import { useNavigate } from 'react-router-dom';

import { BiEdit, BiPlusCircle } from 'react-icons/bi';
import { BsTrash2 } from 'react-icons/bs';
import { FaUserSecret } from 'react-icons/fa';

const ExamManagement = () => {
  const navigate = useNavigate();

  // Dummy exam data
const exams = [
  {
    id: 'exam1',
    title: 'Math Final Exam',
    questions: Array(10).fill({}),
    timeLimit: 60, // in minutes
  },
  {
    id: 'exam2',
    title: 'Science Quiz',
    questions: Array(5).fill({}),
    timeLimit: 30,
  },
  {
    id: 'exam3',
    title: 'History Test',
    questions: Array(8).fill({}),
    timeLimit: 45,
  },
];

// Dummy assignment data
const assignments = [
  { examId: 'exam1', studentId: 'stu1' },
  { examId: 'exam1', studentId: 'stu2' },
  { examId: 'exam2', studentId: 'stu3' },
];

// Dummy results
const results = [
  { examId: 'exam1', studentId: 'stu1' },
  { examId: 'exam2', studentId: 'stu3' },
];

// Utility to get results by exam ID
const getResultsByExamId = (examId) => {
  return results.filter(r => r.examId === examId);
};

// Dummy delete function
const deleteExam = (examId) => {
  console.log(`Deleted exam with ID: ${examId}`);
};



  const handleDelete = (examId) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      deleteExam(examId);
    }
  };

  const getAssignmentCount = (examId) => {
    return assignments.filter(a => a.examId === examId).length;
  };

  const getCompletionCount = (examId) => {
    return getResultsByExamId(examId).length;
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Exams</h2>
        <button
          onClick={() => navigate('/teacher/exams/create')}
          className="flex items-center text-sm text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition duration-150 ease-in-out"
        >
          <BiPlusCircle className="w-4 h-4 mr-2" />
          Create New Exam
        </button>
      </div>
      
      {exams.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-gray-500">No exams created yet. Click the button above to create your first exam.</p>
        </div>
      ) : (
        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Title</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Questions</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Time Limit</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Assigned</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Completed</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {exams.map((exam) => (
                <tr key={exam.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                    {exam.title}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {exam.questions.length}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {exam.timeLimit} min
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {getAssignmentCount(exam.id)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {getCompletionCount(exam.id)}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => navigate(`/admin/exams/assign/${exam.id}`)}
                        className="text-indigo-600 hover:text-indigo-900 p-1"
                        title="Assign Exam"
                      >
                        <FaUserSecret className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => navigate(`/teacher/exams/edit/${exam.id}`)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="Edit Exam"
                      >
                        <BiEdit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(exam.id)}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="Delete Exam"
                      >
                        <BsTrash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ExamManagement;
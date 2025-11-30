import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, FieldArray } from 'formik';
import * as Yup from 'yup';
import { BsArrowLeft, BsTrash2Fill } from 'react-icons/bs';
import { BiPlusCircle } from 'react-icons/bi';


const examValidationSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  description: Yup.string(),
  timeLimit: Yup.number()
    .min(1, 'Time limit must be at least 1 minute')
    .required('Time limit is required'),
  questions: Yup.array()
    .of(
      Yup.object().shape({
        text: Yup.string().required('Question text is required'),
        options: Yup.array()
          .of(Yup.string().required('Option text is required'))
          .length(4, 'Must have exactly 4 options'),
        correctAnswer: Yup.number()
          .min(0, 'Must select a correct answer')
          .max(3, 'Invalid answer selection')
          .required('Must select a correct answer')
      })
    )
    .min(1, 'At least one question is required')
});

const CreateExam = ({ editMode = false, examId, onSubmit }) => {
  const navigate = useNavigate();
  
  const initialValues = {
    title: '',
    description: '',
    timeLimit: 30,
    questions: [
      {
        text: '',
        options: ['', '', '', ''],
        correctAnswer: -1 
      }
    ]
  };

  const handleSubmit = (values, { setSubmitting }) => {
    const examData = {
      id: editMode && examId ? examId : Date.now().toString(),
      ...values,
      createdAt: new Date().toISOString()
    };
    
    onSubmit(examData);
    setSubmitting(false);
    navigate('/teacher/exams');
  };

  return (
    <div className="w-full mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate('/teacher/exams')}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
      >
        <BsArrowLeft className="w-4 h-4 mr-1" />
        Back to Dashboard
      </button>
      
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {editMode ? 'Edit Exam' : 'Create New Exam'}
        </h2>
        
        <Formik
          initialValues={initialValues}
          validationSchema={examValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, isSubmitting, setFieldValue }) => (
            <Form>
              <div className="mb-6">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Exam Title
                </label>
                <Field
                  type="text"
                  id="title"
                  name="title"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter exam title"
                />
                {errors.title && touched.title && (
                  <div className="text-red-500 text-sm mt-1">{errors.title}</div>
                )}
              </div>
              
              <div className="mb-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Exam Description
                </label>
                <Field
                  as="textarea"
                  id="description"
                  name="description"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-0"
                  placeholder="Enter exam description"
                  rows={3}
                />
              </div>
              
              <div className="mb-8">
                <label htmlFor="timeLimit" className="block text-sm font-medium text-gray-700 mb-1">
                  Time Limit (minutes)
                </label>
                <Field
                  type="number"
                  id="timeLimit"
                  name="timeLimit"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-0"
                  min={1}
                />
                {errors.timeLimit && touched.timeLimit && (
                  <div className="text-red-500 text-sm mt-1">{errors.timeLimit}</div>
                )}
              </div>
              
              <FieldArray name="questions">
                {({ push, remove }) => (
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-medium text-gray-800">Questions</h3>
                      <button
                        type="button"
                        onClick={() => push({
                          text: '',
                          options: ['', '', '', ''],
                          correctAnswer: -1
                        })}
                        className="flex items-center text-sm text-white bg-[#FFA000] hover:bg-blue-700 px-3 py-2 rounded-md transition duration-150 ease-in-out"
                      >
                        <BiPlusCircle className="w-4 h-4 mr-1" />
                        Add Question
                      </button>
                    </div>
                    
                    {values.questions.length === 0 && (
                      <div className="text-center py-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
                        <p className="text-gray-500">No questions added yet. Click the button above to add questions.</p>
                      </div>
                    )}
                    
                    {values.questions.map((_, index) => (
                      <div key={index} className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="text-md font-medium">Question {index + 1}</h4>
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <BsTrash2Fill className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Question Text
                          </label>
                          <Field
                            type="text"
                            name={`questions.${index}.text`}
                            className="w-full p-2 border border-gray-300 outline-0 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter question text"
                          />
                          {errors.questions?.[index]?.text && touched.questions?.[index]?.text && (
                            <div className="text-red-500 text-sm mt-1">{errors.questions[index].text}</div>
                          )}
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Options
                          </label>
                          
                          <div className="space-y-3">
                            {[0, 1, 2, 3].map((optionIndex) => (
                              <div key={optionIndex} className="flex items-center">
                                <div className="mr-2">
                                  <input
                                    type="radio"
                                    checked={values.questions[index].correctAnswer === optionIndex}
                                    onChange={() => setFieldValue(`questions.${index}.correctAnswer`, optionIndex)}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 outline-0"
                                  />
                                </div>
                                <Field
                                  type="text"
                                  name={`questions.${index}.options.${optionIndex}`}
                                  className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-blue-500 outline-0 focus:border-blue-500"
                                  placeholder={`Option ${optionIndex + 1}`}
                                />
                              </div>
                            ))}
                          </div>
                          
                          {errors.questions?.[index]?.options && touched.questions?.[index]?.options && (
                            <div className="text-red-500 text-sm mt-1">All options are required</div>
                          )}
                          
                          {errors.questions?.[index]?.correctAnswer && touched.questions?.[index]?.correctAnswer && (
                            <div className="text-red-500 text-sm mt-1">Please select the correct answer</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </FieldArray>
              
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => navigate('/teacher/exams')}
                  className="mr-3 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition duration-150 ease-in-out"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition duration-150 ease-in-out disabled:opacity-50"
                >
                  {editMode ? 'Update Exam' : 'Create Exam'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CreateExam;
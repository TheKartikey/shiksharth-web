import React from "react";
import { createBrowserRouter, Navigate } from 'react-router-dom';


import ExamManagement from "../StudentDashboard/Exams";
import TeacherDashboard from "../StudentDashboard";
import HomepageLayout from "../HomepageLayout";
import Homepage from "../Home";
import ClassesList from "../Classes";
import DivineStudiesCourse from "../Classes/ClassDetails";
import LoginForm from "../Login";
import Dashabord from "../StudentDashboard/Dashboard";
import CreateExam from "../StudentDashboard/Exams/Component/CreateExam";
// const Routes = createBrowserRouter([
//   {
//     path: "/",
//     element: <Login />,
//   },
  
//   {
//     path:'/manager/apps/:appName',
//     element:<PrivateRoute />,
//     children: [
//       {
//         path: "",                     
//         element: <AppManage />,
//         children:[
//           {
//             path:'students',
//             element:<Students />
//           },
//           {
//             path:'teachers',
//             element:<TeachersManagement />
//           },
//           {
//             path:'classes',
//             element:<ClassManagement />
//           },
//         ]
//       }
//     ]

    
//   }
// ]);
const AllRoutes = createBrowserRouter([
  {
    path: "/",
    element: <HomepageLayout />, 
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/classes", element: <ClassesList /> },
      { path: "/classesd", element: <DivineStudiesCourse /> },
      { path: "/login", element: <LoginForm /> },
    ],
  },
  {
    path: "/teacher",
    element: <TeacherDashboard />,
    children: [
      { index: true, element: <Dashabord /> },
      { path: "exams", element: <ExamManagement /> },
      { path: "exams/create", element: <CreateExam /> },
      { path: "exams/create", element: <CreateExam /> },
      { path: "exams/edit/:id", element: <CreateExam /> },
      // more like "schedule", "grades", etc.
    ],
  },
])


export default AllRoutes;

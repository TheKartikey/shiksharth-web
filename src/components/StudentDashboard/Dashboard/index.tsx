"use client"


import DashboardStatsCard from "./Components/StatsCard"




// Assignment card component
const AssignmentCard = ({ title, subject, dueDate, progress }) => (
  <div className="bg-white dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all duration-300">
    <div className="flex justify-between items-start">
      <div>
        <h4 className="font-medium text-slate-900 dark:text-white">{title}</h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subject}</p>
      </div>
      <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
        ⏰ {dueDate}
      </span>
    </div>
    <div className="mt-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm text-slate-600 dark:text-slate-300">Progress</span>
        <span className="text-sm font-medium text-slate-900 dark:text-white">{progress}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  </div>
)

export default function Dashabord() {
  
 
  
  return (
    <div className={`min-h-screen `}>
      <div className="flex bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
     
      

        {/* Main Content */}
       

          {/* Main Content */}
          <main className="p-6">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, Alex! 📚</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Track your academic progress and upcoming assignments.
              </p>
            </div>

            {/* Stats Grid */}
           <DashboardStatsCard />

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Upcoming Assignments */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Upcoming Assignments
                  </h3>
                  <div className="space-y-4">
                    <AssignmentCard
                      title="Database Design Project"
                      subject="Advanced SQL"
                      dueDate="Due in 2 days"
                      progress={75}
                    />
                    <AssignmentCard
                      title="Algorithm Analysis"
                      subject="Data Structures"
                      dueDate="Due in 5 days"
                      progress={30}
                    />
                    <AssignmentCard
                      title="UI/UX Case Study"
                      subject="Web Development"
                      dueDate="Due in 1 week"
                      progress={15}
                    />
                  </div>
                </div>
              </div>

              {/* Course Progress */}
              <div>
                <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Course Progress
                  </h3>
                  <div className="space-y-4">
                    {[
                      { course: "Advanced SQL", progress: 75 },
                      { course: "Data Structures", progress: 60 },
                      { course: "Web Development", progress: 45 },
                      { course: "Machine Learning", progress: 30 },
                    ].map((course, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            {course.course}
                          </span>
                          <span className="text-sm text-slate-600 dark:text-slate-400">
                            {course.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        
      </div>
    </div>
  )
}
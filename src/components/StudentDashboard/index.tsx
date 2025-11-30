"use client"

import React, { useState } from "react"
import { AiTwotoneSetting } from "react-icons/ai"
import { FaCalendarAlt } from "react-icons/fa"
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"
import { PiExamFill } from "react-icons/pi"
import { TbLayoutDashboardFilled } from "react-icons/tb"
import { Link, Outlet } from "react-router-dom"


const navItems = [
  { symbol: <TbLayoutDashboardFilled className="text-[#00796B] text-2xl"/>, label: "Overview", route: "/teacher" },
  { symbol: <PiExamFill className="text-[#00796B] text-2xl"/>, label: "Exams", route: "/teacher/exams" },
  { symbol:<FaCalendarAlt className="text-[#00796B] text-2xl"/>, label: "Schedule", route: "/schedule" },
  { symbol:<AiTwotoneSetting className="text-[#00796B] text-2xl"/>, label: "Grades", route: "/grades" },
  { symbol: <AiTwotoneSetting className="text-[#00796B] text-2xl"/>, label: "Assignments", route: "/assignments" },
  { symbol: <AiTwotoneSetting className="text-[#00796B] text-2xl"/>, label: "Study Groups", route: "/study-groups" },
  { symbol: <AiTwotoneSetting className="text-[#00796B] text-2xl"/>, label: "Progress", route: "/progress" },
  { symbol: <AiTwotoneSetting className="text-[#00796B] text-2xl"/>, label: "Notifications", route: "/notifications" },
  { symbol: <AiTwotoneSetting className="text-[#00796B] text-2xl"/>, label: "Settings", route: "/settings" },
]



export default function TeacherDashboard() {
  const [isDark, setIsDark] = useState(true)
  const [sidebarState, setSidebarState] = useState("mini")
  const [activeNavItem, setActiveNavItem] = useState(0)

  const handleMouseEnter = () => {
    if (sidebarState === "mini") setSidebarState("hover")
  }

  const handleMouseLeave = () => {
    if (sidebarState === "hover") setSidebarState("mini")
  }

  const handleNavItemClick = (index) => {
    setActiveNavItem(index)
    if (sidebarState === "hover") setSidebarState("open")
  }

  const handleToggleClick = () => {
    setSidebarState(sidebarState === "mini" ? "open" : "mini")
  }

  const isExpanded = sidebarState === "hover" || sidebarState === "open"

  return (
    <div className={`min-h-screen ${isDark ? "dark" : ""}`}>
      <div className="flex bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        {/* Sidebar */}
        <div
          className={`fixed left-0 top-0 h-screen bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700
            ${isExpanded ? "w-64" : "w-16"} transition-all duration-300 z-50`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Logo */}
          <div className="flex items-center h-16 px-4 border-b border-slate-200 dark:border-slate-700">
            <span className="text-2xl">🎓</span>
            {isExpanded && (
              <span className="ml-3 font-bold text-xl text-slate-900 dark:text-white">
                EduDash
              </span>
            )}
          </div>

          {/* Nav Items */}
          <nav className="p-2 space-y-1">
            {navItems.map((item, index) => (
  <Link
    key={index}
    to={item.route}
    onClick={() => handleNavItemClick(index)}
    className={`flex items-center w-full p-3 rounded-lg transition-colors
      ${index === activeNavItem 
        ? "bg-blue-50 dark:bg-slate-700/50 text-[#00796B] dark:text-blue-400" 
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
      }`}
  >
    <span className="text-xl">{item.symbol}</span>
    {isExpanded && <span className="ml-3">{item.label}</span>}
  </Link>
))}

          </nav>

          {/* Sidebar Toggle */}
          <button
            onClick={handleToggleClick}
            className="absolute bottom-4 right-4 p-2 rounded-lg bg-slate-100 dark:bg-slate-700/50
              hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {sidebarState === "mini" ? <IoIosArrowForward /> : <IoIosArrowBack />}
          </button>
        </div>

        {/* Main Content */}
        <div className={`flex-1 ${isExpanded ? "ml-64" : "ml-16"} transition-all duration-300`}>
          {/* Header */}
          <header className="sticky top-0 z-40 h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between h-full px-4">
              <div className="flex items-center flex-1">
                <button
                  onClick={handleToggleClick}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                >
                  {sidebarState === "mini" ? <IoIosArrowForward /> : <IoIosArrowBack />}
                </button>
                <div className="ml-4 flex-1 max-w-xl">
                  <div className="">
                    
                    <input
                      type="text"
                      placeholder="Search courses, assignments..."
                      className="w-full   rounded-lg bg-slate-50 dark:bg-slate-700/50 
                        border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500
                        dark:text-white placeholder-slate-500 dark:placeholder-slate-400"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                >
                  {isDark ? "☀️" : "🌙"}
                </button>
                <div className="flex items-center">
                  <img 
                    src="/api/placeholder/32/32" 
                    alt="Student Avatar" 
                    className="w-8 h-8 rounded-full border-2 border-blue-500"
                  />
                  <div className="ml-3 hidden sm:block">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Alex Johnson</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Computer Science</p>
                  </div>
                  <span className="ml-2 text-slate-400">⋮</span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="">
           <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
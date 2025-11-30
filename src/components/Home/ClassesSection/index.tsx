
import { useState } from "react";

import "./classe-section.css"
import { FaGraduationCap } from "react-icons/fa";
import { BiBookOpen, BiCode } from "react-icons/bi";
import { Button, Card } from "antd";
const ClassesSection = ()=>{

    
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    const classes = [
      {
        title: "Primary Classes",
        description:
          "Foundation education for young learners (Class 1-5). Focus on basic subjects and overall development.",
        icon: <FaGraduationCap className="w-16 h-16 text-[#26A69A]" />,
        features: ["English", "Mathematics", "Science", "Social Studies"],
        students: 120,
        gradient: "from-[#00BCD4] to-[#2196F3]",
      },
      {
        title: "Middle Classes",
        description: "Intermediate education (Class 6-8). Advanced concepts and comprehensive learning approach.",
        icon: <BiBookOpen className="w-16 h-16 text-[#FFB300]" />,
        features: ["Advanced Math", "General Science", "Literature", "History"],
        students: 90,
        gradient: "from-[#9C27B0] to-[#E91E63]",
      },
      {
        title: "IT & Software Classes",
        description: "Modern technical education with hands-on practice in latest technologies.",
        icon: <BiCode className="w-16 h-16 text-[#009688]" />,
        features: ["Programming", "Web Development", "Database", "Software Design"],
        students: 60,
        gradient: "from-[#4CAF50] to-[#009688]",
      },
    ]
return(
    <>
  <div className=" bg-gradient-to-br to-[#f4f4f4] from-[#E0F7FA] px-4 py-16 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="inline-block px-4 py-2 bg-[#FFD54F] text-[#004D40] rounded-full text-sm font-medium mb-4 floating">
            Our Classes
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#004D40] mb-4">Choose Your Class</h2>
          <p className="text-xl text-[#00695C] max-w-2xl mx-auto">
            Explore our top categories and find the perfect class for your educational journey
          </p>
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-[#FFD54F] rounded-full opacity-20 pulsing"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#26A69A] rounded-full opacity-20 pulsing"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <Card
              key={index}
              className={`group relative overflow-hidden card-hover-effect bg-[#FFFFFF] ${
                hoveredIndex === index ? "z-10" : "z-0"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${classItem.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>
              <div className="p-8 relative z-10">
                <div className="space-y-6">
                  <div className="p-4 bg-[#FFFFFF] rounded-2xl shadow-lg inline-block transform transition-transform duration-300 group-hover:rotate-6">
                    {classItem.icon}
                  </div>

                  <h3 className="font-bold text-2xl text-[#00796B] group-hover:text-[#009688] transition-colors duration-300">
                    {classItem.title}
                  </h3>

                  <p className="text-base text-[#00695C]">{classItem.description}</p>

                  {/* <ul className="space-y-3">
                    {classItem.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-[#00695C] flex items-center gap-3 feature-item">
                        <div className="w-2 h-2 bg-[#FFB300] rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul> */}

                  <div className="pt-4 border-t border-[#EEEEEE]">
                    <div className="text-lg font-semibold text-[#009688] flex items-center gap-2">
                      <span className="text-3xl">{classItem.students}</span> Students Enrolled
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button
            size="large"
            className="bg-[#00796B] text-[#FFFFFF] hover:bg-[#004D40] transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg px-8 py-3 text-lg pulsing"
          >
            Explore All Classes
          </Button>
        </div>
      </div>
    </div>
    </>
);
}
export default ClassesSection;
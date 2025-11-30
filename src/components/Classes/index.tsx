"use client"


import { BiBookOpen, BiCalculator, BiCode, BiCodeCurly, BiInfoCircle, BiMusic, BiPalette, BiRocket } from "react-icons/bi"
import { CiBeaker1 } from "react-icons/ci"
import {motion} from "framer-motion";
import {  FaGraduationCap, FaLanguage } from "react-icons/fa"
import { Button, Card } from "antd";

const classes = {
  primary: [
    {
      name: "Class 1",
      subjects: [
        { name: "Mathematics", fee: 1000, description: "Foundational math concepts for young learners" },
        { name: "Hindi", fee: 600, description: "Introduction to Hindi language and basic communication" },
        { name: "English", fee: 1000, description: "English language basics and elementary vocabulary" },
      ],
    },
    {
      name: "Class 2",
      subjects: [
        { name: "Mathematics", fee: 1000, description: "Building on basic math with new concepts" },
        { name: "Hindi", fee: 600, description: "Expanding Hindi vocabulary and sentence structure" },
        { name: "English", fee: 1000, description: "Developing reading and writing skills in English" },
      ],
    },
    {
      name: "Class 3",
      subjects: [
        { name: "Mathematics", fee: 1000, description: "Introduction to more advanced mathematical concepts" },
        { name: "Hindi", fee: 600, description: "Hindi literature and advanced grammar" },
        { name: "English", fee: 1000, description: "English comprehension and creative writing" },
      ],
    },
    {
      name: "Class 4",
      subjects: [
        { name: "Mathematics", fee: 1000, description: "Problem-solving and analytical math skills" },
        { name: "Hindi", fee: 600, description: "Advanced Hindi literature and composition" },
        { name: "English", fee: 1000, description: "Advanced English grammar and literature" },
      ],
    },
    {
      name: "Class 5",
      subjects: [
        { name: "Mathematics", fee: 1000, description: "Preparation for middle school mathematics" },
        { name: "Hindi", fee: 600, description: "Comprehensive Hindi language and literature studies" },
        { name: "English", fee: 1000, description: "Comprehensive English language and literature studies" },
      ],
    },
  ],
  middle: [
    {
      name: "Class 6",
      subjects: [
        { name: "Science", fee: 2000, description: "Introduction to scientific concepts and methods" },
        { name: "Mathematics", fee: 2000, description: "Advanced mathematical concepts and problem-solving" },
        { name: "English", fee: 2000, description: "Advanced English literature and composition" },
        { name: "Hindi", fee: 1500, description: "Advanced Hindi literature and composition" },
      ],
    },
    {
      name: "Class 7",
      subjects: [
        { name: "Science", fee: 2000, description: "Deeper exploration of scientific principles" },
        { name: "Mathematics", fee: 2000, description: "Complex mathematical concepts and applications" },
        { name: "English", fee: 2000, description: "Critical analysis of English literature" },
        { name: "Hindi", fee: 1500, description: "Critical analysis of Hindi literature" },
      ],
    },
    {
      name: "Class 8",
      subjects: [
        { name: "Science", fee: 2000, description: "Advanced scientific concepts and experiments" },
        { name: "Mathematics", fee: 2000, description: "Preparation for high school mathematics" },
        { name: "English", fee: 2000, description: "Advanced English composition and literature analysis" },
        { name: "Hindi", fee: 1500, description: "Advanced Hindi composition and literature analysis" },
      ],
    },
  ],
  technical: [
    { name: "HTML/CSS", fee: 2000, description: "Learn to create and style web pages" },
    { name: "JavaScript", fee: 2000, description: "Master the fundamentals of JavaScript programming" },
    { name: "React.js", fee: 2500, description: "Build interactive user interfaces with React" },
    { name: "HTML/Tailwind CSS", fee: 2000, description: "Create responsive designs with Tailwind CSS" },
    { name: "React Native", fee: 3000, description: "Develop mobile apps for iOS and Android" },
    { name: "Express.js", fee: 3000, description: "Build server-side applications with Node.js" },
  ],
}
const getIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case "mathematics":
      return <BiCalculator className="w-8 h-8 text-purple-500" />
    case "hindi":
      return <FaLanguage className="w-8 h-8 text-orange-500" />
    case "english":
      return <BiBookOpen className="w-8 h-8 text-blue-500" />
    case "science":
      return <CiBeaker1 className="w-8 h-8 text-green-500" />
    case "html/css":
    case "html/tailwind css":
      return <BiCode className="w-8 h-8 text-red-500" />
    case "javascript":
      return <BiRocket className="w-8 h-8 text-yellow-500" />
    case "react.js":
    case "react native":
      return <BiPalette className="w-8 h-8 text-cyan-500" />
    case "express.js":
      return <BiMusic className="w-8 h-8 text-indigo-500" />
    default:
      return <FaGraduationCap className="w-8 h-8 text-gray-500" />
  }
}
export default function ClassesList() {

 

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-[#E0F7FA]">
      <Header />
      <main className="container mx-auto px-4 py-12">
       
        <SectionTitle icon={<FaGraduationCap className="w-10 h-10" />} title="Primary Classes" />
        <ClassGrid classes={classes.primary} />

        <SectionTitle icon={<BiBookOpen className="w-10 h-10" />} title="Middle Classes" />
        <ClassGrid classes={classes.middle} />

        <SectionTitle icon={<BiCodeCurly className="w-10 h-10" />} title="Technical Classes" />
        <TechnicalClassGrid classes={classes.technical} />
      </main>
    </div>
  )
}

function Header() {
  return (
    <header className="bg-gradient-to-r from-teal-800 to-teal-500/70 text-white py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Discover Your Potential
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Explore our diverse range of classes and unlock your future
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            size="small"
            className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
          >
            Start Learning Today
          </Button>
        </motion.div>
      </div>
      <div className="absolute right-0 bottom-0 w-1/2 h-full">
        <motion.img
          src="/classes-header1.png"
          alt="Students learning"
          className="object-cover sm:object-contain w-full h-full"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.7, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-teal-800 to-transparent"></div>
    </header>
  )
}

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center space-x-4 mb-8 mt-16">
      <div className="bg-gradient-to-br from-teal-500 to-teal-800 p-3 rounded-full text-white shadow-lg">{icon}</div>
      <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
    </div>
  )
}

function ClassGrid({ classes }: { classes: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {classes.map((classItem, index) => (
        <div
          key={index}
          
        >
          <Card className="overflow-hidden shadow-xl bg-white rounded-xl">
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-4 text-purple-700">{classItem.name}</h3>
              <div className="grid gap-4">
                {classItem.subjects.map((subject: unknown, subIndex: number) => (
                  <SubjectCard key={subIndex} subject={subject} />
                ))}
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  )
}

function SubjectCard({ subject }: { subject: any }) {
  return (
    <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg hover:shadow-xl transition-all duration-300">
      <div className="flex-shrink-0">{getIcon(subject.name)}</div>
      <div>
        <h4 className="font-semibold text-gray-800">{subject.name}</h4>
        <p className="text-sm text-gray-600 mb-2">{subject.description}</p>
        <div className="flex items-center justify-between text-[#004D40] font-semibold">
          <span className="text-2xl">₹{subject.fee}</span> <Button size="small" className="bg-[#004D40] text-white  transition-all duration-300">
            <BiInfoCircle className="w-4 h-4 mr-1" />
            Enroll / Details
          </Button>
        </div>
      </div>
    </div>
  )
}

function TechnicalClassGrid({ classes }: { classes: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {classes.map((classItem, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 bg-white rounded-xl">
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                {getIcon(classItem.name)}
                <h3 className="text-2xl font-bold text-purple-700">{classItem.name}</h3>
              </div>
              <p className="text-gray-600 mb-4">{classItem.description}</p>
              <div className="flex items-center text-purple-600 font-semibold text-lg">
                <span>₹{classItem.fee}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

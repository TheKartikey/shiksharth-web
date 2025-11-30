"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { BiBookOpen, BiTime, BiCalendar, BiDollar } from "react-icons/bi"
import { FaPrayingHands, FaChalkboardTeacher, FaUserGraduate } from "react-icons/fa"


const courseDetails = {
  name: "Divine Wisdom Studies",
  description: "Embark on a transformative journey to explore the depths of divine wisdom and spiritual enlightenment.",
  monthlyFee: 1500,
  duration: "12 months",
  schedule: "Sundays - 10:00 AM to 12:00 PM",
  instructor: "Reverend Sarah Thompson",
  maxStudents: 30,
  topics: [
    "Sacred Texts and Their Interpretations",
    "Meditation and Mindfulness Practices",
    "Comparative Religion Studies",
    "Ethics and Moral Philosophy",
    "Spiritual Leadership",
    "Interfaith Dialogue",
  ],
}

export default function DivineStudiesCourse() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <CourseDetails />
          <RegistrationForm />
        </div>
      </main>
    </div>
  )
}

function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-amber-500 text-white py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.h1
          className="text-4xl md:text-6xl font-serif font-bold mb-4 text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {courseDetails.name}
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {courseDetails.description}
        </motion.p>
      </div>
      <div className="absolute inset-0 bg-[url('/divine-pattern.svg')] opacity-10"></div>
    </header>
  )
}

function CourseDetails() {
  return (
    <div className="overflow-hidden shadow-xl bg-white rounded-xl">
      <div className="p-6">
        <h2 className="text-3xl font-serif font-bold text-purple-600 mb-6">Course Overview</h2>
        <div className="grid gap-6">
          <InfoItem
            icon={<BiDollar className="w-8 h-8" />}
            label="Monthly Fee"
            value={`₹${courseDetails.monthlyFee}`}
          />
          <InfoItem icon={<BiTime className="w-8 h-8" />} label="Duration" value={courseDetails.duration} />
          <InfoItem icon={<BiCalendar className="w-8 h-8" />} label="Schedule" value={courseDetails.schedule} />
          <InfoItem
            icon={<FaChalkboardTeacher className="w-8 h-8" />}
            label="Instructor"
            value={courseDetails.instructor}
          />
          <InfoItem
            icon={<FaUserGraduate className="w-8 h-8" />}
            label="Class Size"
            value={`Max ${courseDetails.maxStudents} students`}
          />
        </div>
        <h3 className="text-2xl font-serif font-semibold text-purple-600 mt-8 mb-4">Course Curriculum</h3>
        <ul className="grid gap-3">
          {courseDetails.topics.map((topic, index) => (
            <li key={index} className="flex items-center space-x-3">
              <FaPrayingHands className="text-amber-500 flex-shrink-0" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <img
            src="/divine-class-image.jpg"
            alt="Divine Wisdom Class"
            className="w-full h-64 object-cover rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  )
}

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Here you would typically send the data to your backend
  }

  return (
    <div className="overflow-hidden shadow-xl bg-white rounded-xl">
      <div className="p-6">
        <h2 className="text-3xl font-serif font-bold text-purple-600 mb-6">Register for Divine Wisdom Studies</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Your Spiritual Journey (Optional)
            </label>
            <input
              id="message"
              name="message"
              
              value={formData.message}
              onChange={handleInputChange}
              className="w-full"
              placeholder="Tell us about your spiritual background or what you hope to gain from this course..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-700 hover:to-amber-600 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            <BiBookOpen className="w-5 h-5 mr-2 inline-block" />
            Begin Your Divine Journey
          </button>
        </form>
        <div className="mt-8">
          <img
            src="/divine-wisdom-image.jpg"
            alt="Divine Wisdom"
            className="w-full h-64 object-cover rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  )
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center space-x-4 bg-purple-50 p-4 rounded-lg">
      <div className="text-purple-600 flex-shrink-0">{icon}</div>
      <div>
        <p className="text-sm text-purple-600 font-medium">{label}</p>
        <p className="font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  )
}


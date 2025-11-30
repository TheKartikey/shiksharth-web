"use client";
import { motion } from "framer-motion";
import { FaSearch, FaBook, FaComments } from "react-icons/fa";

export default function ChooseUsBenefit() {
  return (
    <div className="min-h-screen bg-[#f4f4f4] flex items-center justify-center p-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/choose-us.png" 
            alt="Student"
            className="w-full "
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center space-y-6"
        >
          <h2 className="text-4xl font-bold text-[#00796B]">Why Choose Our Coaching?</h2>
          <p className="text-lg text-[#004D40]">
            Explore a wide range of courses tailored to help students achieve their
            academic and professional goals.
          </p>

          {/* Features */}
          <div className="space-y-4">
            <motion.div
              className="flex items-center space-x-4"
              
            >
              <div className="p-4 bg-[#B2EBF2] rounded-full">
                <FaSearch className="text-2xl text-[#00796B]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#00796B]">Easy to Find Courses</h3>
                <p className="text-[#004D40]">Search for courses effortlessly and find the perfect fit for your needs.</p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center space-x-4"
              
            >
              <div className="p-4 bg-[#FFD54F] rounded-full">
                <FaBook className="text-2xl text-[#FF8F00]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#00796B]">Flexible Booking</h3>
                <p className="text-[#004D40]">Easily book classes and manage your schedule with our user-friendly platform.</p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center space-x-4"
              
            >
              <div className="p-4 bg-[#64B5F6] rounded-full">
                <FaComments className="text-2xl text-[#0D47A1]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#00796B]">24/7 Support</h3>
                <p className="text-[#004D40]">Chat with our admin anytime for quick assistance and guidance.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

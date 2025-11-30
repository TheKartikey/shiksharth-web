import React, { useState } from "react";
import { motion } from "framer-motion";
import { BiLock } from "react-icons/bi";

import { BsArrowRight } from "react-icons/bs";
import { FaChalkboardTeacher, FaMobileAlt } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Button, Input } from "@heroui/react";

const LoginForm = () => {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const animatedShapes = Array.from({ length: 14 }).map((_, i) => ({
  size: Math.random() * 30 + 20,
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: Math.random() * 8,
  shape: ["circle", "square", "triangle", "hexagon"][Math.floor(Math.random() * 4)],
  color: ["#FFB300", "#26A69A", "#64B5F6", "#EF5350"][Math.floor(Math.random() * 4)]
}));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login attempted", { mobile, password });
  };

  return (
 <div className="min-h-screen bg-gradient-to-br from-[#E0F7FA] to-[#B2EBF2] flex items-center justify-center relative overflow-hidden">
      {animatedShapes.map((shape, idx) => (
        <motion.div
          key={idx}
          className="absolute opacity-20 blur-sm"
          style={{
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            left: `${shape.left}%`,
            top: `${shape.top}%`,
            backgroundColor: shape.color,
            borderRadius: shape.shape === "circle" ? "9999px" : shape.shape === "square" ? "0" : undefined,
            clipPath: shape.shape === "triangle"
              ? "polygon(50% 0%, 0% 100%, 100% 100%)"
              : shape.shape === "hexagon"
              ? "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)"
              : undefined
          }}
          animate={{ scale: [1, 1.3, 1], rotate: [0, 360, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, delay: shape.delay }}
        />
      ))}

      <motion.div
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md z-10 backdrop-blur-sm border border-[#B2EBF2]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="text-center mb-6"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <FaChalkboardTeacher className="mx-auto text-5xl text-[#004D40] mb-3" />
          <h2 className="text-4xl font-bold text-[#004D40] tracking-tight">
            Welcome Back, Teacher!
          </h2>
          <p className="text-sm text-[#00695C] mt-1">
            Please enter your credentials to access your dashboard.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Mobile Number Input */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              
              <Input
                startContent={<FaMobileAlt className="text-[#009688]" size={25} />}
                type="text"
                placeholder="Enter Mobile No."
                value={mobile}
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/\D/g, "");
                  setMobile(onlyNumbers);
                }}
                className="w-full rounded-lg border border-[#009688] transition"
              />
            </motion.div>

            {/* Custom Password Input with Masking */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <div className="relative w-full">
              
                <Input
                  startContent={<BiLock className="text-[#009688]" size={25} />}
                  type={showPassword ? "text":"password"}
                  placeholder="Enter Your Password"
                  value={password} // Display masked password
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-[#009688] transition "
                  endContent={<button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className=" text-[#009688] focus:outline-none"
                >
                  {showPassword ? <AiOutlineEyeInvisible size={25} /> : <AiOutlineEye size={25} />}
                </button>}
                />
                {/* Eye Icon for Show/Hide Password */}
                
              </div>
            </motion.div>

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-[#FFA000] text-white py-2 rounded-lg flex items-center justify-center space-x-2"
            >
              <span>Login</span>
              <BsArrowRight className="ml-2" />
            </motion.button>
          </form>

        <div className="text-center mt-4">
          <a href="#" className="text-sm text-[#1976D2] hover:underline">
            Forgot Password?
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginForm;

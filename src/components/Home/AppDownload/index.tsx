"use client"

import { Button, Input, Radio } from "antd"
import { useState } from "react"


const AppDownload=()=> {
  const [contactMethod, setContactMethod] = useState("email")

  return (
    <section className="py-2 bg-[#FFFFFF]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="/app-download.png"
              alt="EduCoach App Screenshot"
              width={300}
              height={600}
              className="mx-auto transform -rotate-28"
            />
            <img
              src="/app-download.png"
              alt="EduCoach App Screenshot 2"
              width={300}
              height={600}
              className="absolute top-0 left-1/2 transform -translate-x-1/2 rotate-20"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#00796B] mb-4">Get Our Learning App</h2>
            <p className="text-[#004D40] mb-8">
              Access your courses, track progress, and learn on the go. Download our mobile app to enhance your learning
              experience.
            </p>

            <div className="space-y-6">
              
                <div className="flex items-center space-x-2">
                  <Radio value="email" id="email" />
                  <label htmlFor="email">Email</label>
                </div>
           
              <div className="flex gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white border-[#B2EBF2] border"
                />
                <Button className="bg-[#FFB300] text-white hover:bg-[#FFD54F]">Share App Link</Button>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-[#004D40]">Download app from</p>
                <div className="flex gap-4">
                  <Button
className="bg-[#00796B] text-white py-2 rounded-sm border-[#00796B] border-2 border-double"
                  >
                    <img
                      src="/google-play.png"
                      alt="Google Play"
                      width={24}
                      height={24}
                    />
                    <div className="flex flex-col items-start grow py-1">
                      <p className="text-[10px]">GET IT ON</p>
                      <p>Google Play</p>
                    </div>
                  </Button>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppDownload;
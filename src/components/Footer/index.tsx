"use client"




import { Button, Input } from "antd"
import { FaFacebook, FaInstagram, FaPhone, FaTwitter } from "react-icons/fa"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="bg-[#00796B] text-white">
      {/* Features Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FFB300] rounded-full flex items-center justify-center">
              <img
                src="/placeholder.svg"
                alt="Expert Teachers"
                width={48}
                height={48}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h3 className="font-semibold">Expert Teachers</h3>
              <p className="text-sm text-[#E0F7FA]">Learn from the best</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FFB300] rounded-full flex items-center justify-center">
              <img
                src="/placeholder.svg"
                alt="Online Classes"
                width={48}
                height={48}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h3 className="font-semibold">Online Classes</h3>
              <p className="text-sm text-[#E0F7FA]">Learn Anywhere!</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FFB300] rounded-full flex items-center justify-center">
              <img
                src="/placeholder.svg"
                alt="Study Materials"
                width={48}
                height={48}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h3 className="font-semibold">Study Materials</h3>
              <p className="text-sm text-[#E0F7FA]">Comprehensive Resources</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FFB300] rounded-full flex items-center justify-center">
              <img
                src="/placeholder.svg"
                alt="24/7 Support"
                width={48}
                height={48}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h3 className="font-semibold">24/7 Support</h3>
              <p className="text-sm text-[#E0F7FA]">Always Here to Help!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h2 className="text-xl font-semibold mb-4">About Us</h2>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Our Teachers
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Student Guidelines
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Our Courses</h2>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Mathematics
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Science
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  English
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Test Prep
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Resources</h2>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Study Materials
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Newsletter</h2>
            <p className="mb-4 text-sm">Stay updated with our latest courses, educational tips, and special offers!</p>
            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border-[#E0F7FA]/20 text-white placeholder:text-[#E0F7FA]/60"
              />
              <Button className="w-full bg-[#FFB300] text-[#004D40] hover:bg-[#FFB300]/90">Subscribe</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#E0F7FA]/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <img src="/placeholder.svg" alt="EduCoach Logo" width={100} height={40} className="h-10 w-auto" />
            </div>
            <p className="text-sm text-center md:text-left">© 2024 EduCoach. All rights reserved</p>
            <div className="flex gap-4">
              <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                <FaFacebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                <FaInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                <FaTwitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link to="#" className="hover:text-[#E0F7FA] transition-colors">
                <FaPhone className="h-5 w-5" />
                <span className="sr-only">Phone</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


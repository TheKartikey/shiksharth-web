"use client"

import { useEffect, useRef, useState } from "react";


import { FaQuoteLeft } from "react-icons/fa6";
import { cn } from "../../utils";


const testimonials = [
  {
    id: 1,
    content:
      "The React.js course was incredible! The instructors made complex concepts easy to understand. I went from knowing nothing about React to building full applications.",
    author: "Sarah Chen",
    role: "Web Development Student",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    content:
      "My son's grades in Mathematics improved significantly after joining the primary education program. The teachers are patient and use innovative teaching methods.",
    author: "Michael Brown",
    role: "Parent",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    content:
      "The Node.js backend development course gave me the confidence to build scalable applications. The practical projects were particularly helpful.",
    author: "David Kumar",
    role: "Full Stack Student",
    image: "/placeholder.svg",
  },
  {
    id: 4,
    content:
      "The coding bootcamp for kids is amazing! My daughter loves the interactive way of learning HTML and CSS. It's perfect for young minds.",
    author: "Emily Roberts",
    role: "Parent",
    image: "/placeholder.svg",
  },
]

 const Testimonials=()=> {
    const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const carouselRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setActiveIndex((current) => (current + 1) % testimonials.length)
      }
    }, 5000) // Auto scroll every 5 seconds

    return () => clearInterval(interval)
  }, [isPaused])

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const pauseCarousel = () => setIsPaused(true)
    const resumeCarousel = () => setIsPaused(false)

    carousel.addEventListener("mouseenter", pauseCarousel)
    carousel.addEventListener("mouseleave", resumeCarousel)
    carousel.addEventListener("touchstart", pauseCarousel)
    carousel.addEventListener("touchend", resumeCarousel)

    return () => {
      carousel.removeEventListener("mouseenter", pauseCarousel)
      carousel.removeEventListener("mouseleave", resumeCarousel)
      carousel.removeEventListener("touchstart", pauseCarousel)
      carousel.removeEventListener("touchend", resumeCarousel)
    }
  }, [])

  const getVisibleTestimonials = () => {
    const indices = []
    for (let i = -1; i <= 1; i++) {
      indices.push((activeIndex + i + testimonials.length) % testimonials.length)
    }
    return indices
  }
  
  return (
    <section className="py-16 bg-[#E0F7FA] overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="text-center mb-4">
        <h2 className="text-3xl font-bold text-[#00796B] mb-4">What Our Students Say</h2>
        <p className="text-[#004D40] max-w-2xl mx-auto">
          Hear from our students about their learning journey and success stories
        </p>
      </div>

      <div ref={carouselRef} className="relative w-full mx-auto">
        <div className="flex justify-center items-center min-h-[400px]">
          {getVisibleTestimonials().map((index, position) => (
            <div
              key={testimonials[index].id}
              className={cn(
                "absolute transition-all duration-500 ease-in-out",
                position === 0 && "translate-x-[-100%] scale-75 opacity-60",
                position === 1 && "scale-100 opacity-100 z-10",
                position === 2 && "translate-x-[100%] scale-75 opacity-60",
              )}
            >
              <div
                className={cn(
                  "bg-white rounded-xl shadow-lg p-6 md:p-8 transition-all duration-500",
                  position === 1 ? "w-full md:w-[600px]" : "w-full md:w-[400px]",
                )}
              >
                <FaQuoteLeft className="text-[#FFB300] h-8 w-8 mb-4" />
                <p className="text-[#004D40] text-lg mb-6">{testimonials[index].content}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[index].image || "/placeholder.svg"}
                    alt={testimonials[index].author}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <h4 className="font-semibold text-[#00796B]">{testimonials[index].author}</h4>
                    <p className="text-sm text-[#26A69A]">{testimonials[index].role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-0">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                index === activeIndex ? "bg-[#00796B] scale-100" : "bg-[#B2EBF2] scale-75 hover:scale-90",
              )}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  </section>
  )
}

export default Testimonials;
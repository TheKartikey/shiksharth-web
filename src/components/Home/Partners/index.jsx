 "use client"
 const Partners=() =>{
    const partners = [
      { name: "Microsoft", logo: "/placeholder.svg?height=100&width=200" },
      { name: "Google", logo: "/placeholder.svg?height=100&width=200" },
      { name: "Udemy", logo: "/placeholder.svg?height=100&width=200" },
      { name: "Coursera", logo: "/placeholder.svg?height=100&width=200" },
      { name: "edX", logo: "/placeholder.svg?height=100&width=200" },
      { name: "FreeCodeCamp", logo: "/placeholder.svg?height=100&width=200" },
    ]
  
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#00796B] mb-12">Our Learning Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center p-4 hover:opacity-80 transition-opacity"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  width={200}
                  height={100}
                  className="max-w-[120px] h-auto grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  export default Partners;
  
  
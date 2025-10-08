import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"

const Hero = () => {
  return (
    <div className="min-h-[90vh] w-full relative bg-gradient-to-br from-[#FFAC1C] via-[#FF9B28] to-[#CD7F32] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-white/40 rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-white/30 rounded-full"></div>
        <div className="absolute top-1/3 left-1/2 w-1 h-1 bg-white/60 rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-[90vh] content-container">
        {/* Left Content */}
        <div className="flex-1 text-white lg:pr-16 text-center lg:text-left py-20">
          <div className="max-w-2xl mx-auto lg:mx-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6">
              Premium roasted for
              <br />
              <span className="font-semibold">your satisfaction</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Discover the perfect crunch and flavor in every bite. Our
              artisanal roasted peanuts are crafted with traditional methods and
              premium ingredients for an exceptional experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="/store"
                className="btn-peanut bg-white text-[#CD7F32] hover:bg-gray-100"
              >
                Shop Now
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="/about"
                className="btn-peanut-outline border-white text-white hover:bg-white hover:text-[#CD7F32]"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>

        {/* Right Content - Featured Product Display */}
        <div className="flex-1 relative hidden lg:block">
          <div className="relative max-w-lg mx-auto">
            {/* Main product showcase */}
            <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-3xl p-8 peanut-shadow-lg">
              <div className="bg-white rounded-2xl p-8 text-center">
                <div className="w-32 h-40 bg-gradient-to-b from-[#CD7F32] to-[#FFAC1C] rounded-2xl mx-auto mb-6 shadow-xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="text-white font-bold text-center relative z-10">
                    <div className="text-3xl mb-2">🥜</div>
                    <div className="text-sm">Premium</div>
                    <div className="text-sm">Roasted</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Artisan Roasted
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Traditional crafted excellence
                </p>
                <div className="flex justify-center items-center gap-2">
                  <span className="text-2xl font-bold gradient-text">$24</span>
                  <span className="text-xs bg-[#CD7F32] text-white px-2 py-1 rounded-full">
                    Fresh
                  </span>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">✨</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-white/30 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🌟</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero

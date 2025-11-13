import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioProjects } from './data/projects'

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      type: 'intro',
      title: 'We Build Digital Experiences',
      subtitle: 'That Inspire Confidence',
      description: 'Premium digital solutions for forward-thinking organizations'
    },
    ...portfolioProjects.map(project => ({
      type: 'project',
      ...project
    })),
    {
      type: 'closing',
      title: 'Let\'s Build the Future',
      subtitle: 'Together',
      description: 'Trusted by innovative organizations worldwide'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const currentSlideData = slides[currentSlide]

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-gray-50 overflow-hidden relative">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-8 left-8 z-20"
      >
        <img src="/logo.png" alt="We Care Technology" className="h-12 md:h-16 object-contain drop-shadow-lg" />
      </motion.div>

      {/* Background gradient animation */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-blue-300/30 rounded-full filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-slate-300/30 rounded-full filter blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Main Slide Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-8">
        <AnimatePresence mode="wait">
          {currentSlideData.type === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-5xl"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <span className="px-6 py-3 rounded-full bg-white/80 border border-blue-200 text-blue-700 text-sm font-medium tracking-wider backdrop-blur-sm shadow-sm">
                  PORTFOLIO PRESENTATION
                </span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-7xl md:text-9xl font-bold text-gray-900 mb-6 leading-tight drop-shadow-lg"
              >
                {currentSlideData.title}
                <br />
                <span className="bg-linear-to-r from-blue-600 via-slate-700 to-gray-800 bg-clip-text text-transparent drop-shadow-lg">
                  {currentSlideData.subtitle}
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl text-gray-600"
              >
                {currentSlideData.description}
              </motion.p>
            </motion.div>
          )}

          {currentSlideData.type === 'project' && (
            <motion.div
              key={`project-${currentSlide}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-7xl px-4"
            >
              {/* Project Header */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-12"
              >
                <div className="inline-block px-4 py-2 rounded-full bg-blue-100 border border-blue-300 text-blue-700 text-sm font-medium mb-4">
                  {currentSlideData.category} • Project {currentSlide} of {slides.length - 2}
                </div>
                <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 drop-shadow-lg">
                  {currentSlideData.title}
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  {currentSlideData.description}
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-12">
                {/* Left Column - Images */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-6"
                >
                  {/* Main Image */}
                  <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-xl">
                    <img 
                      src={currentSlideData.mainImage || currentSlideData.images?.[0]} 
                      alt={currentSlideData.title}
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
                  </div>

                  {/* Additional Images Grid */}
                  {currentSlideData.images && currentSlideData.images.length > 1 && (
                    <div className="grid grid-cols-2 gap-4">
                      {currentSlideData.images.slice(1, 5).map((img, idx) => (
                        <div key={idx} className="rounded-xl overflow-hidden border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
                          <img src={img} alt={`${currentSlideData.title} ${idx + 2}`} className="w-full h-32 object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>

                {/* Right Column - Case Study Details */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-8"
                >
                  {/* Challenge */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span className="text-red-500">⚡</span> Challenge
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed">{currentSlideData.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span className="text-blue-500">💡</span> Solution
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed">{currentSlideData.solution}</p>
                  </div>

                  {/* Results */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-green-500">📈</span> Impact & Results
                    </h3>
                    <ul className="space-y-3">
                      {currentSlideData.results?.map((result, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-lg text-gray-600">
                          <span className="text-green-500 mt-1 text-xl">✓</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Features */}
                  {currentSlideData.features && (
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Key Capabilities</h3>
                      <div className="flex flex-wrap gap-2">
                        {currentSlideData.features.map((feature, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 text-sm rounded-full bg-white border border-gray-300 text-gray-700 shadow-sm font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}

          {currentSlideData.type === 'closing' && (
            <motion.div
              key="closing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-5xl"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-7xl md:text-9xl font-bold text-gray-900 mb-6 leading-tight drop-shadow-lg"
              >
                {currentSlideData.title}
                <br />
                <span className="bg-linear-to-r from-blue-600 to-slate-700 bg-clip-text text-transparent drop-shadow-lg">
                  {currentSlideData.subtitle}
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl text-gray-600 mb-8"
              >
                {currentSlideData.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-12"
              >
                <p className="text-3xl md:text-4xl font-semibold text-gray-800 mb-2">
                  We <span className="text-blue-600">Care</span> for All Your Digital Needs
                </p>
                <p className="text-lg text-gray-500 italic">
                  Because we care about your company's success
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-gray-700 text-lg"
              >
                wct@wecaretech.com • Riyadh, Saudi Arabia
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-6">
        {/* Previous Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevSlide}
          className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-white hover:border-blue-300 transition-all shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>

        {/* Slide Indicators */}
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-12 bg-linear-to-r from-blue-600 to-slate-600'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Next Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextSlide}
          className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-white hover:border-purple-300 transition-all shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>

      {/* Slide Counter */}
      <div className="absolute top-8 right-8 z-20 text-gray-700 font-medium">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Keyboard navigation hint */}
      <div className="absolute bottom-8 right-8 z-20 text-gray-500 text-sm">
        Use ← → arrows to navigate
      </div>
    </div>
  )
}

export default App

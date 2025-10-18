"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import Navbar from "./Navbar"
import { FaBook, FaBookReader, FaCalendarCheck, FaSearch, FaUserCheck, FaHeart } from "react-icons/fa"
import { MovingBorder } from "./ui/aceternity/moving-border"
import Sparkles from "./ui/aceternity/sparkles"
import { Card3D } from "./ui/aceternity/3d-card"
import { Meteors } from "./ui/aceternity/meteor"

const Home = () => {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      try {
        const decoded = JSON.parse(atob(token.split(".")[1]))
        setIsLoggedIn(true)
        setUsername(decoded.name)
      } catch (error) {
        console.error("Invalid token", error)
      }
    }
  }, [])

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate(`/${username}`)
    } else {
      navigate("/signup")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center"></div>
        </div>

        <Meteors number={20} className="opacity-70" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center md:text-left"
            >
              {/* Changed from TextReveal to a simple div */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
                  <Sparkles>Discover Your Next Great Read</Sparkles>
                </h1>
              </div>
              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
                BookVerse connects you with thousands of books. Browse, borrow, and build your reading journey with our
                digital library.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <MovingBorder className="p-0.5 bg-transparent" duration={3000} containerClassName="rounded-full">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleGetStarted}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-medium text-white shadow-lg hover:shadow-blue-500/20 transition duration-300"
                  >
                    {isLoggedIn ? "My Library" : "Get Started"}
                  </motion.button>
                </MovingBorder>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/books")}
                  className="px-8 py-3 bg-transparent border-2 border-blue-500 rounded-full font-medium text-white hover:bg-blue-500/10 transition duration-300"
                >
                  Browse Books
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:block"
            >
              <Card3D className="w-full max-w-md mx-auto">
                <div className="relative">
                  <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                  <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                  <div className="absolute inset-0 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
                  <img
                    src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80"
                    alt="Books"
                    className="relative z-10 rounded-2xl shadow-2xl"
                  />
                </div>
              </Card3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mb-4 text-white"
            >
              <Sparkles>Everything You Need for Your Reading Journey</Sparkles>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
              Our platform is designed to make discovering and enjoying books seamless and delightful.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FaSearch className="w-6 h-6" />}
              title="Discover Books"
              description="Search and explore our vast collection of books across all genres."
              delay={0}
            />
            <FeatureCard
              icon={<FaBookReader className="w-6 h-6" />}
              title="Easy Lending"
              description="Borrow books with just one click and manage your reading list."
              delay={0.1}
            />
            <FeatureCard
              icon={<FaCalendarCheck className="w-6 h-6" />}
              title="Track Progress"
              description="Keep track of your borrowed books and return dates."
              delay={0.2}
            />
            <FeatureCard
              icon={<FaBook className="w-6 h-6" />}
              title="Curated Collections"
              description="Explore hand-picked collections based on themes and interests."
              delay={0.3}
            />
            <FeatureCard
              icon={<FaHeart className="w-6 h-6" />}
              title="Wishlist"
              description="Save books you want to read later in your personal wishlist."
              delay={0.4}
            />
            <FeatureCard
              icon={<FaUserCheck className="w-6 h-6" />}
              title="Personalized Experience"
              description="Get recommendations based on your reading history and preferences."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mb-4 text-white"
            >
              How BookVerse Works
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
              Our simple process makes borrowing and returning books effortless.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              number="01"
              title="Create Account"
              description="Sign up for a free account to access all features."
              delay={0}
            />
            <StepCard
              number="02"
              title="Browse Books"
              description="Explore our collection and find books you love."
              delay={0.1}
            />
            <StepCard
              number="03"
              title="Borrow Books"
              description="Lend books with one click and start reading."
              delay={0.2}
            />
            <StepCard
              number="04"
              title="Return & Review"
              description="Return books when done and share your thoughts."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 relative overflow-hidden">
        <Meteors number={10} className="opacity-30" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mb-4 text-white"
            >
              <Sparkles>What Our Readers Say</Sparkles>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="BookVerse has transformed how I discover new books. The lending process is seamless!"
              author="Aarav S."
              role="Avid Reader"
              rating={5}
              delay={0}
            />
            <TestimonialCard
              quote="I love the personalized recommendations. They've introduced me to authors I never would have found otherwise."
              author="Meera K."
              role="Book Enthusiast"
              rating={4}
              delay={0.1}
            />
            <TestimonialCard
              quote="The wishlist feature helps me keep track of all the books I want to read next. Highly recommend!"
              author="Rohit B."
              role="Literature Student"
              rating={5}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-12 rounded-3xl backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              <Sparkles>Ready to Start Your Reading Journey?</Sparkles>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of readers who have already discovered their next favorite book with BookVerse.
            </p>
            <MovingBorder className="p-0.5" containerClassName="rounded-full inline-block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleGetStarted}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-medium text-white shadow-lg hover:shadow-blue-500/20 transition duration-300"
              >
                {isLoggedIn ? "Go to My Library" : "Join BookVerse Today"}
              </motion.button>
            </MovingBorder>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">BookVerse</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Our Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Reading Lists
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Book Clubs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Events
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Connect</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© {new Date().getFullYear()} BookVerse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 group"
  >
    <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-400 transition-all duration-300">
      {title}
    </h3>
    <p className="text-gray-400">{description}</p>
  </motion.div>
)

const StepCard = ({ number, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="relative"
  >
    <div className="text-6xl font-bold text-blue-600/20 mb-4">{number}</div>
    <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
    <p className="text-gray-400">{description}</p>
    {number !== "04" && (
      <div className="hidden md:block absolute top-8 right-0 transform translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
    )}
  </motion.div>
)

const TestimonialCard = ({ quote, author, role, rating, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700"
  >
    <div className="flex mb-4">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-gray-300 mb-6 italic">"{quote}"</p>
    <div>
      <p className="font-semibold text-white">{author}</p>
      <p className="text-gray-500 text-sm">{role}</p>
    </div>
  </motion.div>
)

export default Home

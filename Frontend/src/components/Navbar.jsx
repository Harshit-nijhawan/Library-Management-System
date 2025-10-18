"use client"

import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import axios from "axios"
import { FaBook, FaSignInAlt, FaUserPlus, FaBars, FaTimes } from "react-icons/fa"

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [books, setBooks] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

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

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const showBooks = async () => {
    try {
      const res = await axios.get("http://localhost:3000/books/")
      setBooks(res.data)
      navigate("/books", { state: { books: res.data } })
    } catch (error) {
      console.error("Error fetching books:", error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    setIsLoggedIn(false)
    setUsername("")
    navigate("/")
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-gray-900/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center cursor-pointer"
              onClick={() => navigate("/")}
            >
              <FaBook className="h-8 w-8 text-blue-500" />
              <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                LMS
              </span>
            </motion.div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" label="Home" currentPath={location.pathname} />
            <NavLink
              to="/books"
              label="Books"
              currentPath={location.pathname}
              onClick={(e) => {
                e.preventDefault()
                showBooks()
              }}
            />

            {isLoggedIn ? (
              <>
                <NavLink to={`/${username}`} label="My Library" currentPath={location.pathname} />
                <NavLink to={`/${username}/wishlist`} label="Wishlist" currentPath={location.pathname} />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  Logout
                </motion.button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  label="Login"
                  currentPath={location.pathname}
                  icon={<FaSignInAlt className="mr-1" />}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/signup")}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 flex items-center"
                >
                  <FaUserPlus className="mr-1" /> Sign Up
                </motion.button>
              </>
            )}

            <NavLink to="/admin" label="Admin" currentPath={location.pathname} />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-300 hover:text-white focus:outline-none">
              {isMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-900 shadow-lg"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <MobileNavLink to="/" label="Home" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink
                to="/books"
                label="Books"
                onClick={() => {
                  showBooks()
                  setIsMenuOpen(false)
                }}
              />

              {isLoggedIn ? (
                <>
                  <MobileNavLink to={`/${username}`} label="My Library" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavLink to={`/${username}/wishlist`} label="Wishlist" onClick={() => setIsMenuOpen(false)} />
                  <button
                    onClick={() => {
                      handleLogout()
                      setIsMenuOpen(false)
                    }}
                    className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-white hover:bg-red-500/20"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <MobileNavLink to="/login" label="Login" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavLink to="/signup" label="Sign Up" onClick={() => setIsMenuOpen(false)} />
                </>
              )}

              <MobileNavLink to="/admin" label="Admin" onClick={() => setIsMenuOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

const NavLink = ({ to, label, currentPath, onClick, icon }) => {
  const isActive = currentPath === to

  return (
    <motion.a
      href={to}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${
        isActive ? "text-white bg-blue-600/20" : "text-gray-300 hover:text-white hover:bg-gray-700/30"
      } transition-all duration-300`}
    >
      {icon} {label}
    </motion.a>
  )
}

const MobileNavLink = ({ to, label, onClick }) => {
  return (
    <a
      href={to}
      onClick={onClick}
      className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700/30"
    >
      {label}
    </a>
  )
}

export default Navbar

"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import { FaBook, FaUsers, FaSignOutAlt, FaPlus, FaHome } from "react-icons/fa"
import Navbar from "./Navbar"

const Dashboard = () => {
  const [bookData, setBookData] = useState({
    id: "",
    title: "",
    image: "",
    author: "",
    genre: "",
  })

  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("") // "success" or "error"
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setBookData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage("")
    setMessageType("")

    const token = localStorage.getItem("adminToken")

    if (!token) {
      setMessage("Unauthorized. Please login as admin.")
      setMessageType("error")
      navigate("/admin")
      return
    }

    try {
      const res = await axios.post("http://localhost:3000/admin/submitBook", bookData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (res.data.status === "success") {
        setMessage(res.data.message)
        setMessageType("success")
        setBookData({ id: "", title: "", image: "", author: "", genre: "" })
      } else {
        setMessage(res.data.message)
        setMessageType("error")
      }
    } catch (error) {
      console.error("Error submitting book:", error)
      setMessage(error.response?.data?.message || "Failed to add book. Please try again.")
      setMessageType("error")
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    navigate("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-600">
              Admin Dashboard
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Manage your library, add new books, and oversee user accounts.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/admin/dashboard/Allbooks"
                className="px-6 py-3 bg-purple-600/20 text-purple-400 rounded-full font-medium hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center"
              >
                <FaBook className="mr-2" /> View All Books
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/admin/dashboard/users"
                className="px-6 py-3 bg-blue-600/20 text-blue-400 rounded-full font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center"
              >
                <FaUsers className="mr-2" /> Manage Users
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/"
                className="px-6 py-3 bg-green-600/20 text-green-400 rounded-full font-medium hover:bg-green-600 hover:text-white transition-all duration-300 flex items-center"
              >
                <FaHome className="mr-2" /> Home
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-6 py-3 bg-red-600/20 text-red-400 rounded-full font-medium hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center"
              >
                <FaSignOutAlt className="mr-2" /> Logout
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Add Book Form */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 shadow-xl"
          >
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-purple-600/20 rounded-full flex items-center justify-center mr-3">
                <FaPlus className="text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Add a New Book</h2>
            </div>

            {message && (
              <div
                className={`mb-6 p-4 rounded-lg text-sm ${
                  messageType === "success"
                    ? "bg-green-500/20 border border-green-500/50 text-green-300"
                    : "bg-red-500/20 border border-red-500/50 text-red-300"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="id" className="block text-sm font-medium text-gray-300 mb-1">
                    Book ID
                  </label>
                  <input
                    type="text"
                    id="id"
                    name="id"
                    value={bookData.id}
                    onChange={handleChange}
                    required
                    className="block w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                    placeholder="Enter unique ID"
                  />
                </div>

                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
                    Book Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={bookData.title}
                    onChange={handleChange}
                    required
                    className="block w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                    placeholder="Enter book title"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="author" className="block text-sm font-medium text-gray-300 mb-1">
                  Author
                </label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={bookData.author}
                  onChange={handleChange}
                  required
                  className="block w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                  placeholder="Enter author name"
                />
              </div>

              <div>
                <label htmlFor="image" className="block text-sm font-medium text-gray-300 mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={bookData.image}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                  placeholder="Enter image URL (optional)"
                />
              </div>

              <div>
                <label htmlFor="genre" className="block text-sm font-medium text-gray-300 mb-1">
                  Genre
                </label>
                <select
                  id="genre"
                  name="genre"
                  value={bookData.genre}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                >
                  <option value="">Select a genre (optional)</option>
                  <option value="Fiction">Fiction</option>
                  <option value="Non-Fiction">Non-Fiction</option>
                  <option value="Science Fiction">Science Fiction</option>
                  <option value="Fantasy">Fantasy</option>
                  <option value="Mystery">Mystery</option>
                  <option value="Romance">Romance</option>
                  <option value="Thriller">Thriller</option>
                  <option value="Biography">Biography</option>
                  <option value="History">History</option>
                  <option value="Self-Help">Self-Help</option>
                  <option value="Children">Children</option>
                </select>
              </div>

              <div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 px-4 rounded-lg font-medium text-white ${
                    isLoading
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/20"
                  } transition-all duration-300 flex justify-center items-center`}
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></div>
                      Adding Book...
                    </>
                  ) : (
                    <>
                      <FaPlus className="mr-2" /> Add Book
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard

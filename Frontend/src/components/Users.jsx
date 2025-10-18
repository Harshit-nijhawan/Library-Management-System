"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import {
  FaArrowLeft,
  FaSearch,
  FaExclamationTriangle,
  FaUser,
  FaBook,
  FaCalendarAlt,
  FaMoneyBillWave,
} from "react-icons/fa"
import Navbar from "./Navbar"

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("adminToken")
        if (!token) {
          navigate("/admin") // Redirect to admin login page
          return
        }
        const response = await axios.get("http://localhost:3000/admin/dashboard/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (Array.isArray(response.data)) {
          setUsers(response.data)
        } else {
          setError("Received data is not in the expected format.")
        }
      } catch (err) {
        console.error("Failed to fetch users:", err)
        setError("Failed to load users.")
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [navigate])

  // Calculate fine function
  const calculateFine = (lentDate) => {
    const lent = new Date(lentDate)
    const today = new Date()

    // Normalize both dates to ignore the time part
    const lentOnly = new Date(lent.getFullYear(), lent.getMonth(), lent.getDate())
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())

    const diffDays = Math.floor((todayOnly - lentOnly) / (1000 * 60 * 60 * 24))
    const fine = diffDays > 30 ? (diffDays - 30) * 2 : 0

    return { diffDays, fine }
  }

  // Filter users based on search term
  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id?.toString().includes(searchTerm),
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-4 text-gray-400">Loading users...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex items-center justify-center">
        <div className="text-center">
          <FaExclamationTriangle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Error</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="px-4 py-2 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-teal-500 to-green-600">
              Manage Users
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              View and manage user accounts and their borrowed books.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/admin/dashboard")}
              className="px-6 py-3 bg-blue-600/20 text-blue-400 rounded-full font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center mx-auto mb-8"
            >
              <FaArrowLeft className="mr-2" /> Back to Dashboard
            </motion.button>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-8">
              <input
                type="text"
                placeholder="Search by name, email, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-3 pl-12 pr-4 rounded-full bg-gray-800/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700"
              />
              <FaSearch className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Users Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-12 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
              <FaExclamationTriangle className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No Users Found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm
                  ? "No users match your search criteria. Try adjusting your search."
                  : "There are no users registered in the system yet."}
              </p>
              {searchTerm && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSearchTerm("")}
                  className="px-6 py-3 bg-blue-600 rounded-full font-medium text-white hover:bg-blue-700 transition-all duration-300"
                >
                  Clear Search
                </motion.button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} calculateFine={calculateFine} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

const UserCard = ({ user, calculateFine }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-400 mr-4">
              <FaUser className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">{user.name}</h3>
              <p className="text-sm text-gray-400">{user.email}</p>
            </div>
          </div>
          <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded-full">ID: {user.id}</span>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-300 mb-2 flex items-center">
            <FaBook className="mr-2 text-blue-400" /> Lent Books
          </h4>
          {Array.isArray(user.books) && user.books.length > 0 ? (
            <div className="space-y-3">
              {user.books.map((book) => {
                const { diffDays, fine } = calculateFine(book.lentDate)
                return (
                  <div key={book.id} className="bg-gray-700/30 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-medium text-white">{book.title}</h5>
                        <p className="text-xs text-gray-400">{book.author}</p>
                      </div>
                      {fine > 0 && (
                        <span className="text-xs px-2 py-1 bg-red-600/20 text-red-400 rounded-full flex items-center">
                          <FaMoneyBillWave className="mr-1" /> ₹{fine}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex items-center text-xs text-gray-400">
                      <FaCalendarAlt className="mr-1" />
                      <span>
                        {new Date(book.lentDate).toLocaleDateString()} ({diffDays} days)
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">No books lent</p>
          )}
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-2 flex items-center">
            <FaBook className="mr-2 text-pink-400" /> Wishlist
          </h4>
          {Array.isArray(user.wishlist) && user.wishlist.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {user.wishlist.map((book) => (
                <span
                  key={book.id}
                  className="text-xs px-2 py-1 bg-pink-600/20 text-pink-400 rounded-full whitespace-nowrap"
                >
                  {book.title}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">No books in wishlist</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default Users

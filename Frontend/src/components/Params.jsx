"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import { jwtDecode } from "jwt-decode"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { FaBook, FaHeart, FaSignOutAlt, FaSearch } from "react-icons/fa"
import Navbar from "./Navbar"

const Params = () => {
  const { name } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [books, setBooks] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [selectedBook, setSelectedBook] = useState(location.state?.selectedBook || null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      toast.error("Please login first.")
      navigate("/login")
      return
    }

    try {
      const decoded = jwtDecode(token)
      const currentTime = Date.now() / 1000

      if (decoded.exp < currentTime) {
        toast.info("Session expired. Please log in again.")
        localStorage.removeItem("token")
        navigate("/login")
        return
      }

      const tokenUsername = decoded.username || decoded.name
      if (tokenUsername !== name) {
        toast.info("Redirected to your profile.")
        navigate(`/${tokenUsername}`, { replace: true })
        return
      }

      // Fetch books
      const fetchBooks = async () => {
        try {
          const res = await axios.get("http://localhost:3000/books")
          setBooks(res.data)

          // If there's a selected book from navigation, show lend confirmation
          if (location.state?.selectedBook) {
            setSelectedBook(location.state.selectedBook)
          }
        } catch (err) {
          console.error("Failed to fetch books", err)
          toast.error("Failed to load books.")
        } finally {
          setIsLoading(false)
        }
      }

      fetchBooks()
    } catch (err) {
      console.error("Invalid token", err)
      toast.error("Invalid token.")
      localStorage.removeItem("token")
      navigate("/login")
    }
  }, [navigate, name, location.state])

  const handleLend = async (bookId) => {
    const token = localStorage.getItem("token")
    if (!token) {
      toast.error("You need to log in first!")
      return
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/lend",
        { bookId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      toast.success(res.data.message)
      setSelectedBook(null) // Close the modal after lending
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to lend book")
    }
  }

  const handleWishlist = async (book) => {
    if (!wishlist.some((b) => b.id === book.id)) {
      const token = localStorage.getItem("token")
      if (!token) {
        toast.error("No token found. Please log in.")
        return
      }

      try {
        await axios.post(
          `http://localhost:3000/wishlist`,
          { book },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

        setWishlist((prevWishlist) => [...prevWishlist, book])
        toast.success(`${book.title} added to Wishlist!`)
      } catch (error) {
        console.error("Error adding to wishlist:", error)
        if (error.response && error.response.status === 401) {
          toast.error("Unauthorized. Please log in again.")
        } else {
          toast.error("Failed to add to wishlist.")
        }
      }
    } else {
      toast.info(`${book.title} is already in your Wishlist.`)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/")
  }

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <Navbar />
      <ToastContainer position="top-right" theme="dark" />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600">
              Welcome, {name}!
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Explore our collection, lend books, and manage your reading journey all in one place.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`/${name}/profile`}
                className="px-6 py-3 bg-blue-600/20 text-blue-400 rounded-full font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center"
              >
                <FaBook className="mr-2" /> My Lent Books
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`/${name}/wishlist`}
                className="px-6 py-3 bg-pink-600/20 text-pink-400 rounded-full font-medium hover:bg-pink-600 hover:text-white transition-all duration-300 flex items-center"
              >
                <FaHeart className="mr-2" /> My Wishlist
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

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-3 pl-12 pr-4 rounded-full bg-gray-800/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700"
              />
              <FaSearch className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
              <p className="mt-4 text-gray-400">Loading books...</p>
            </div>
          ) : filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onLendClick={() => handleLend(book.id)}
                  onWishlistClick={() => handleWishlist(book)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-400">No books found matching your search.</p>
              <button
                onClick={() => setSearchTerm("")}
                className="mt-4 px-4 py-2 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Book Lend Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gray-800 rounded-xl p-6 max-w-md w-full"
          >
            <h3 className="text-xl font-bold mb-4">Lend "{selectedBook.title}"?</h3>
            <p className="text-gray-300 mb-6">
              You're about to lend "{selectedBook.title}" by {selectedBook.author}. This book will be added to your lent
              books.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setSelectedBook(null)}
                className="px-4 py-2 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleLend(selectedBook.id)}
                className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-500 transition"
              >
                Confirm Lend
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

const BookCard = ({ book, onLendClick, onWishlistClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 flex flex-col"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={
            book.image ||
            "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2730&q=80"
          }
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-semibold text-white truncate">{book.title}</h3>
          <p className="text-sm text-gray-300">{book.author}</p>
        </div>
      </div>

      <div className="p-4 flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-gray-400">ID: {book.id}</span>
          <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded-full">{book.genre || "Fiction"}</span>
        </div>
        <p className="text-sm text-gray-400 line-clamp-3">
          {book.description ||
            "No description available for this book. Explore this title to discover its content and themes."}
        </p>
      </div>

      <div className="p-4 pt-0 flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onLendClick}
          className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-md text-white font-medium hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 flex items-center justify-center"
        >
          <FaBook className="mr-2" /> Lend
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onWishlistClick}
          className="p-2 bg-gray-700 rounded-md text-gray-300 hover:bg-pink-600/20 hover:text-pink-400 transition-all duration-300"
        >
          <FaHeart />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default Params

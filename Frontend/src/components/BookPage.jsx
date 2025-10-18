"use client"

import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { FaSearch, FaHeart, FaBookOpen } from "react-icons/fa"
import Navbar from "./Navbar"
import { Card3D } from "./ui/aceternity/3d-card"
import Sparkles from "./ui/aceternity/sparkles"
import { Meteors } from "./ui/aceternity/meteor"

const BookPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [books, setBooks] = useState(location.state?.books || [])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("All")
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

  // Extract unique genres from books
  const genres = ["All", ...new Set(books.map((book) => book.genre || "Uncategorized"))]

  // Filter books based on search term and selected genre
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre
    return matchesSearch && matchesGenre
  })

  const handleLendClick = (book) => {
    if (isLoggedIn) {
      navigate(`/${username}`, { state: { selectedBook: book } })
    } else {
      navigate("/login")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pb-20 relative overflow-hidden">
      <Navbar />

      <Meteors number={15} className="opacity-40" />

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
              <Sparkles>Explore Our Collection</Sparkles>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Discover books from various genres and authors. Find your next great read!
            </p>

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

      {/* Genre Filter */}
      <section className="pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {genres.map((genre) => (
              <motion.button
                key={genre}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedGenre === genre ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {genre}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} onLendClick={() => handleLendClick(book)} isLoggedIn={isLoggedIn} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-400">No books found matching your search.</p>
              <button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedGenre("All")
                }}
                className="mt-4 px-4 py-2 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

const BookCard = ({ book, onLendClick, isLoggedIn }) => {
  return (
    <Card3D className="h-full" containerClassName="h-full py-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 flex flex-col h-full"
      >
        <div className="relative h-64 overflow-hidden">
          <img
            src={
              book.image ||
              "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2730&q=80" ||
              "/placeholder.svg"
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
            <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded-full">
              {book.genre || "Fiction"}
            </span>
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
            <FaBookOpen className="mr-2" /> {isLoggedIn ? "Lend" : "Login to Lend"}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-gray-700 rounded-md text-gray-300 hover:bg-pink-600/20 hover:text-pink-400 transition-all duration-300"
          >
            <FaHeart />
          </motion.button>
        </div>
      </motion.div>
    </Card3D>
  )
}

export default BookPage

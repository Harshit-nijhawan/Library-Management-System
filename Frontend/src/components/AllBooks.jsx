"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import { FaArrowLeft, FaSearch, FaExclamationTriangle, FaTrash } from "react-icons/fa"
import Navbar from "./Navbar"

const AllBooks = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("All")
  const [confirmDelete, setConfirmDelete] = useState(null)
  const navigate = useNavigate()

  // Fetch books when the component mounts
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem("adminToken")
        if (!token) {
          navigate("/admin") // Redirect to admin login page
          return
        }

        const response = await axios.get("http://localhost:3000/admin/dashboard/Allbooks", {
          headers: {
            Authorization: `Bearer ${token}`, // Send the token in the Authorization header
          },
        })
        setBooks(response.data)
      } catch (error) {
        console.error("Error fetching books:", error)
        setError("Failed to fetch books. Please try again.")
      } finally {
        setLoading(false) // Stop loading once data is fetched
      }
    }

    fetchBooks()
  }, [navigate])

  // Extract unique genres from books
  const genres = ["All", ...new Set(books.map((book) => book.genre || "Uncategorized").filter(Boolean))]

  // Filter books based on search term and selected genre
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre
    return matchesSearch && matchesGenre
  })

  // Handle delete operation for a book
  const handleDelete = async (id) => {
    const token = localStorage.getItem("adminToken")

    if (!token) {
      navigate("/admin")
      return
    }

    try {
      await axios.delete(`http://localhost:3000/admin/delete/book/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`, // Include the token in the request
        },
      })

      // Remove the book from the state if deletion is successful
      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id))
      setConfirmDelete(null) // Reset confirmation state
    } catch (error) {
      console.error("Error deleting book:", error)
      alert("Failed to delete the book.")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-purple-500 border-r-transparent"></div>
          <p className="mt-4 text-gray-400">Loading books...</p>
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
            className="px-4 py-2 bg-purple-600 rounded-md text-white hover:bg-purple-700 transition"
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-600">
              Manage Books
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              View, search, and manage all books in your library collection.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/admin/dashboard")}
              className="px-6 py-3 bg-purple-600/20 text-purple-400 rounded-full font-medium hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center mx-auto mb-8"
            >
              <FaArrowLeft className="mr-2" /> Back to Dashboard
            </motion.button>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-8">
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-3 pl-12 pr-4 rounded-full bg-gray-800/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700"
              />
              <FaSearch className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
            </div>

            {/* Genre Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {genres.map((genre) => (
                <motion.button
                  key={genre}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedGenre === genre ? "bg-purple-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  {genre}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Books List */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {filteredBooks.length === 0 ? (
            <div className="text-center py-12 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
              <FaExclamationTriangle className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No Books Found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm || selectedGenre !== "All"
                  ? "No books match your current filters. Try adjusting your search or filter criteria."
                  : "There are no books in the library yet. Add some books to get started!"}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchTerm("")
                  setSelectedGenre("All")
                }}
                className="px-6 py-3 bg-purple-600 rounded-full font-medium text-white hover:bg-purple-700 transition-all duration-300"
              >
                Clear Filters
              </motion.button>
            </div>
          ) : (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead className="bg-gray-700/50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                      >
                        ID
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                      >
                        Book
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                      >
                        Author
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                      >
                        Genre
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {filteredBooks.map((book) => (
                      <tr key={book.id} className="hover:bg-gray-700/30 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{book.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              <img
                                className="h-10 w-10 rounded-md object-cover"
                                src={
                                  book.image ||
                                  "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2730&q=80" ||
                                  "/placeholder.svg"
                                }
                                alt={book.title}
                              />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-white">{book.title}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{book.author}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-600/20 text-purple-300">
                            {book.genre || "Uncategorized"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          {confirmDelete === book.id ? (
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => handleDelete(book.id)}
                                className="text-red-400 hover:text-red-300 transition"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setConfirmDelete(null)}
                                className="text-gray-400 hover:text-gray-300 transition"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDelete(book.id)}
                              className="text-red-400 hover:text-red-300 transition flex items-center justify-end space-x-1 ml-auto"
                            >
                              <FaTrash className="mr-1" /> Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default AllBooks

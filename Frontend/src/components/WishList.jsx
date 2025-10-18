"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { FaArrowLeft, FaBook, FaTrash, FaHeart } from "react-icons/fa"
import Navbar from "./Navbar"

const WishList = () => {
  const { name } = useParams()
  const navigate = useNavigate()
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const token = localStorage.getItem("token")

        if (!token) {
          toast.error("You must be logged in.")
          navigate("/login")
          return
        }

        const payload = JSON.parse(atob(token.split(".")[1]))
        const usernameFromToken = payload.username || payload.name

        if (usernameFromToken !== name) {
          toast.info("Redirected to your profile.")
          navigate(`/${usernameFromToken}`, { replace: true })
          return
        }

        const response = await axios.get("http://localhost:3000/wishlist", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.data && response.data.wishlist) {
          setWishlist(response.data.wishlist)
        } else {
          setWishlist([])
        }
      } catch (error) {
        console.error("Failed to fetch wishlist", error)
        setError("Failed to fetch wishlist.")
      } finally {
        setLoading(false)
      }
    }

    fetchWishlist()
  }, [name, navigate])

  const handleRemoveFromWishlist = async (bookId) => {
    try {
      const response = await axios.delete("http://localhost:3000/wishlist/remove", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: { bookId },
      })

      toast.success(response.data.message)
      setWishlist((prevWishlist) => prevWishlist.filter((book) => book.id !== bookId))
    } catch (error) {
      console.error("Failed to remove from wishlist", error)
      toast.error("Error removing book from wishlist")
    }
  }

  const handleLend = async (bookId) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/lend",
        { bookId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      )

      toast.success(res.data.message)

      // Remove from wishlist after lending
      setWishlist((prevWishlist) => prevWishlist.filter((book) => book.id !== bookId))
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to lend book")
    }
  }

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-red-500 to-purple-600">
              Your Wishlist
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Books you've saved for later. Lend them when you're ready or remove them from your list.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/${name}`)}
              className="px-6 py-3 bg-blue-600/20 text-blue-400 rounded-full font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center mx-auto"
            >
              <FaArrowLeft className="mr-2" /> Back to Library
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Wishlist Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-pink-500 border-r-transparent"></div>
              <p className="mt-4 text-gray-400">Loading your wishlist...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-xl text-red-400">{error}</p>
              <button
                onClick={() => navigate(`/${name}`)}
                className="mt-4 px-4 py-2 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition"
              >
                Go Back
              </button>
            </div>
          ) : wishlist.length === 0 ? (
            <div className="text-center py-12 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
              <FaHeart className="mx-auto h-16 w-16 text-gray-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Your Wishlist is Empty</h3>
              <p className="text-gray-400 mb-6">
                You haven't added any books to your wishlist yet. Browse our collection and save books for later!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/${name}`)}
                className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full font-medium text-white hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-300"
              >
                Discover Books
              </motion.button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {wishlist.map((book) => (
                <WishlistCard
                  key={book.id}
                  book={book}
                  onRemove={() => handleRemoveFromWishlist(book.id)}
                  onLend={() => handleLend(book.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

const WishlistCard = ({ book, onRemove, onLend }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-pink-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/5 flex flex-col"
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
        <div className="absolute top-2 right-2">
          <div className="bg-pink-500/20 p-2 rounded-full text-pink-400">
            <FaHeart />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-semibold text-white truncate">{book.title}</h3>
          <p className="text-sm text-gray-300">{book.author}</p>
        </div>
      </div>

      <div className="p-4 flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-gray-400">ID: {book.id}</span>
          <span className="text-xs px-2 py-1 bg-pink-600/20 text-pink-400 rounded-full">Wishlist</span>
        </div>
        <p className="text-sm text-gray-400 line-clamp-3">
          {book.description ||
            "This book is on your wishlist. Lend it when you're ready to read or remove it if you're no longer interested."}
        </p>
      </div>

      <div className="p-4 pt-0 flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onLend}
          className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-md text-white font-medium hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 flex items-center justify-center"
        >
          <FaBook className="mr-2" /> Lend Now
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRemove}
          className="p-2 bg-gray-700 rounded-md text-gray-300 hover:bg-red-600/20 hover:text-red-400 transition-all duration-300"
        >
          <FaTrash />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default WishList

"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { FaArrowLeft, FaCalendarAlt, FaMoneyBillWave, FaBook, FaExclamationTriangle } from "react-icons/fa"
import Navbar from "./Navbar"

const UserProfile = () => {
  const { name } = useParams()
  const [lentBooks, setLentBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchLentBooks = async () => {
      try {
        const token = localStorage.getItem("token")

        if (!token) {
          console.log("No token found. Redirecting to login.")
          navigate("/login")
          return
        }

        const payload = JSON.parse(atob(token.split(".")[1])) // simple JWT decode
        const tokenUsername = payload.username || payload.name

        if (tokenUsername !== name) {
          toast.info("Redirected to your profile.")
          navigate(`/${tokenUsername}`, { replace: true })
          return
        }

        const res = await axios.get("http://localhost:3000/lent", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const books = res.data
        console.log(books)

        books.forEach((book) => {
          if (book.daysLent >= 27 && book.daysLent < 30) {
            const daysLeft = 30 - book.daysLent
            toast.warn(`📢 "${book.title}" is due in ${daysLeft} day(s)!`, {
              position: "top-right",
              autoClose: 6000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              theme: "dark",
            })
          }
        })

        setLentBooks(books)
      } catch (err) {
        console.error("Failed to fetch lent books", err)
        setError("Failed to fetch lent books.")
      } finally {
        setLoading(false)
      }
    }

    fetchLentBooks()
  }, [name, navigate])

  const handleReturn = async (bookId) => {
    const confirmReturn = window.confirm("Are you sure you want to return this book?")
    if (!confirmReturn) return

    const token = localStorage.getItem("token")

    if (!token) {
      toast.error("You must be logged in to return a book.")
      return
    }

    try {
      const res = await axios.delete("http://localhost:3000/return", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: { bookId },
      })
      toast.success(res.data.message || "Book returned successfully!", {
        theme: "dark",
      })
      setLentBooks((prev) => prev.filter((book) => book.id !== bookId))
    } catch (err) {
      console.error("Failed to return book", err)
      toast.error(err.response?.data?.message || "Error returning book", {
        theme: "dark",
      })
    }
  }

  const handlePay = async (bookId) => {
    try {
      const token = localStorage.getItem("token")

      const res = await axios.patch(
        "http://localhost:3000/pay-fine",
        { bookId },
        { headers: { Authorization: `Bearer ${token}` } },
      )

      if (res.data.success) {
        toast.success(`✅ Fine for "${res.data.bookTitle}" paid! Returning book...`, {
          theme: "dark",
        })

        const returnRes = await axios.delete("http://localhost:3000/return", {
          headers: { Authorization: `Bearer ${token}` },
          data: { bookId },
        })

        toast.success(returnRes.data.message || "Book returned successfully!", {
          theme: "dark",
        })

        setLentBooks((prev) => prev.filter((book) => book.id !== bookId))
      } else {
        toast.error("❌ Error paying fine.", {
          theme: "dark",
        })
      }
    } catch (err) {
      console.error("Payment/return error:", err)
      toast.error("Something went wrong during payment or return.", {
        theme: "dark",
      })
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600">
              Your Lent Books
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Manage your borrowed books, track due dates, and return books when you're done.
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

      {/* Lent Books Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
              <p className="mt-4 text-gray-400">Loading your lent books...</p>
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
          ) : lentBooks.length === 0 ? (
            <div className="text-center py-12 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
              <FaBook className="mx-auto h-16 w-16 text-gray-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No Books Borrowed</h3>
              <p className="text-gray-400 mb-6">
                You haven't borrowed any books yet. Explore our collection and find your next great read!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/${name}`)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-medium text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
              >
                Browse Books
              </motion.button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {lentBooks.map((book) => (
                <LentBookCard
                  key={book.id}
                  book={book}
                  onReturn={() => handleReturn(book.id)}
                  onPay={() => handlePay(book.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

const LentBookCard = ({ book, onReturn, onPay }) => {
  const isOverdue = book.daysLent > 30
  const isNearDue = book.daysLent >= 27 && book.daysLent <= 30
  const daysLeft = 30 - book.daysLent

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 flex flex-col ${
        isOverdue
          ? "border-red-500/50 hover:shadow-red-500/10"
          : isNearDue
            ? "border-yellow-500/50 hover:shadow-yellow-500/10"
            : "border-gray-700 hover:border-blue-500/50 hover:shadow-blue-500/5"
      } hover:shadow-lg`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            book.image ||
            "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2730&q=80"
          }
          alt={book.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>

        {isOverdue && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
            <FaExclamationTriangle className="mr-1" /> Overdue
          </div>
        )}

        {isNearDue && !isOverdue && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
            <FaExclamationTriangle className="mr-1" /> Due Soon
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-semibold text-white truncate">{book.title}</h3>
          <p className="text-sm text-gray-300">{book.author}</p>
        </div>
      </div>

      <div className="p-4 flex-grow">
        <div className="flex items-center text-sm text-gray-400 mb-2">
          <FaCalendarAlt className="mr-2" />
          <span>Lent on: {new Date(book.lentDate).toLocaleDateString()}</span>
        </div>

        <div className="flex items-center text-sm mb-2">
          <span className={`${isOverdue ? "text-red-400" : isNearDue ? "text-yellow-400" : "text-gray-400"}`}>
            {isOverdue
              ? `Overdue by ${book.daysLent - 30} days`
              : isNearDue
                ? `Due in ${daysLeft} days`
                : `${book.daysLent} days since lent`}
          </span>
        </div>

        {book.fine > 0 && (
          <div className="flex items-center text-sm text-red-400 mb-2">
            <FaMoneyBillWave className="mr-2" />
            <span>Fine: ₹{book.fine}</span>
          </div>
        )}
      </div>

      <div className="p-4 pt-0">
        {book.daysLent <= 30 ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onReturn}
            className="w-full py-2 bg-blue-600 rounded-md text-white font-medium hover:bg-blue-500 transition-all duration-300"
          >
            Return Book
          </motion.button>
        ) : book.fine > 0 && !book.finePaid ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onPay}
            className="w-full py-2 bg-red-600 rounded-md text-white font-medium hover:bg-red-500 transition-all duration-300"
          >
            Pay Fine ₹{book.fine}
          </motion.button>
        ) : (
          <span className="block w-full py-2 text-center text-green-400 font-medium">Returned</span>
        )}
      </div>
    </motion.div>
  )
}

export default UserProfile

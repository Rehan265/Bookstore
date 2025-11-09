import React from 'react'
import { useNavigate } from 'react-router-dom'

function BookCard({ item }) {

  const navigate = useNavigate();

  return (
    <div className="max-w-sm w-full bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{item.bookName}</h2>
      <p className="text-sm text-gray-500 mb-1">
        Author: <span className="text-gray-700">{item.bookAuthor}</span>
      </p>
      <p className="text-sm text-gray-500 mb-1">
        Price: <span className="text-green-600 font-medium">$ {item.bookPrice}</span>
      </p>
      <p className="text-sm text-gray-500">
        Published: <span className="text-gray-700">{item.bookPublishDate}</span>
      </p>

      <div className="mt-4 flex justify-end">
        <button
          onClick={() => navigate(`/book/${item?._id}`)}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
        >
          Show More
        </button>
      </div>
    </div>
  )
}

export default BookCard

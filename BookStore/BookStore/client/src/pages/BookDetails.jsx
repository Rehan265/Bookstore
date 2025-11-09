import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BookDetailsSkeleton from '../components/BookDetailsSkeleton';
import { GlobalState } from '../context/GlobalCOntext';

function BookDetails() {

    const { fetchBookDataById, isLoading, bookById, deleteBook } = useContext(GlobalState)
    const navigate = useNavigate();
    const params = useParams();

    useEffect(() => {
        checkAuth()
    }, [])

    useEffect(() => {
        const { id } = params;
        fetchBookDataById(id);
    }, [])



    if (isLoading) {
        return <BookDetailsSkeleton />
    }

    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{bookById?.bookName}</h2>
            <p className="text-gray-600 mb-2">
                Author: <span className="text-gray-800">{bookById?.bookAuthor}</span>
            </p>
            <p className="text-gray-600 mb-2">
                Price: <span className="text-green-600 font-semibold">$ {bookById?.bookPrice}</span>
            </p>
            <p className="text-gray-600 mb-6">
                Published: <span className="text-gray-800">{bookById?.bookPublishDate}</span>
            </p>

            <div className="flex justify-end space-x-4">
                <button onClick={() => navigate(`/update-book/${bookById?._id}`)} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    Edit
                </button>
                <button onClick={() => deleteBook(bookById?._id)} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                    Delete
                </button>
            </div>
        </div>
    );
}

export default BookDetails;

import React from 'react';

function BookDetailsSkeleton() {
    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200 animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-2/3 mb-4"></div>

            <div className="h-4 bg-gray-300 rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>

            <div className="flex justify-end space-x-4">
                <div className="h-10 w-20 bg-gray-300 rounded-lg"></div>
                <div className="h-10 w-20 bg-gray-300 rounded-lg"></div>
            </div>
        </div>
    );
}

export default BookDetailsSkeleton;

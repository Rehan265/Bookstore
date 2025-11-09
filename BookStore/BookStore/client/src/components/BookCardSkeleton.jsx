import React from 'react';

const BookCardSkeleton = () => {
    return (
        <div className="max-w-sm w-full bg-white shadow-lg rounded-2xl p-6 border border-gray-200 animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/4 mb-4"></div>

            <div className="mt-4 flex justify-end space-x-3">
                <div className="h-9 w-16 bg-gray-300 rounded-lg"></div>
                <div className="h-9 w-16 bg-gray-300 rounded-lg"></div>
            </div>
        </div>
    );
};

export default BookCardSkeleton;

import React from 'react'
import BookCardSkeleton from './BookCardSkeleton'

function BookListSkeleton() {
    return (
        <div className='mt-4 flex flex-wrap gap-4'>
            {
                [0, 1, 2, 3, 4, 5, 6].map((_, index) => {
                    return <BookCardSkeleton key={index} />
                })
            }
        </div>
    )
}

export default BookListSkeleton
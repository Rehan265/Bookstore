import React, { useContext, useEffect } from 'react'
import BookCard from '../components/BookCard'
import BookListSkeleton from '../components/BookListSkeleton';
import { GlobalState } from '../context/GlobalCOntext';

function Books() {
    const { allBooks, isLoading, fetchAllBooks } = useContext(GlobalState);

    useEffect(() => {
        fetchAllBooks();
    }, [])

    return (
        <>
            <div className='mx-10'>
                <h1 className='text-center font-bold text-4xl mt-2'>Books</h1>
                {
                    isLoading ? <BookListSkeleton /> : <div className='mt-4 flex flex-wrap gap-4'>
                        {
                            allBooks.map((item) => {
                                return <BookCard key={item?._id} item={item} />
                            })
                        }
                    </div>
                }
            </div>
        </>
    )
}

export default Books
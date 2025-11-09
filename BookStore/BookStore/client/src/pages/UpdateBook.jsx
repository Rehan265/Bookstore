import axios from 'axios'
import { useContext, useEffect } from 'react';
import { GlobalState } from '../context/GlobalCOntext';
import { useParams } from 'react-router-dom';

const UpdateBook = () => {

    const { formData, setFormData, isLoading, fetchBookDataById, bookById, updateBook , checkAuth } = useContext(GlobalState);
    const params = useParams();
    const { id } = params;

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        updateBook(id);
    }

    useEffect(() => {
        checkAuth()
    }, [])

    useEffect(() => {
        fetchBookDataById(id);
        setFormData({ ...bookById })

    }, [])

    return (
        <div className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-6 border border-gray-200 mt-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Update Book</h2>
            <form className="space-y-4" onSubmit={(e) => handleOnSubmit(e)}>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Book Name</label>
                    <input
                        required
                        value={formData.bookName}
                        onChange={(e) => setFormData({ ...formData, bookName: e.target.value })}
                        type="text"
                        name="bookName"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter book name"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Author</label>
                    <input
                        required
                        value={formData.bookAuthor}
                        onChange={(e) => setFormData({ ...formData, bookAuthor: e.target.value })}
                        type="text"
                        name="bookAuthor"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter author's name"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Price</label>
                    <input
                        required
                        value={formData.bookPrice}
                        onChange={(e) => setFormData({ ...formData, bookPrice: e.target.value })}
                        type="number"
                        name="bookPrice"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter price"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Publish Date</label>
                    <input
                        required
                        value={formData.bookPublishDate}
                        onChange={(e) => setFormData({ ...formData, bookPublishDate: e.target.value })}
                        type="date"
                        name="bookPublishDate"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="text-right pt-4">
                    <button
                        disabled={isLoading}
                        type="submit"
                        className="disabled:bg-green-100 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
                    >
                        {
                            isLoading ? "Updating Book..." : "Update Book"
                        }
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateBook;

import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


export const GlobalState = createContext();

function GlobalContext({ children }) {

    const initialFormData = {
        bookName: "",
        bookPrice: 0,
        bookAuthor: "",
        bookPublishDate: new Date().getDate(),
    }


    const initialRegisterFormData = {
        userName: "",
        userEmail: "",
        userPassword: "",
    }
    const initialLoginFormData = {
        userEmail: "",
        userPassword: "",
    }

    const [allBooks, setAllBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [bookById, setBookById] = useState({});
    const [showAlert, setShowAlert] = useState(false);
    const [alertMsg, setAlertMsg] = useState("");

    const [registerFormData, setRegisterFormData] = useState(initialRegisterFormData);
    const [loginFormData, setLoginFormData] = useState(initialLoginFormData);

    const navigate = useNavigate();

    const updateBook = async (bookId) => {
        try {
            setIsLoading(true)
            await axios.put(`http://localhost:5000/api/v1/book/${bookId}`, { ...formData, updatedAt: new Date().getDate() })
            setFormData(initialFormData);
            setShowAlert(true);
            setAlertMsg("✏️ Book updated successfully!")
            navigate("/")
        } catch (error) {

        } finally {
            setIsLoading(false)
        }
    }

    const fetchBookDataById = async (bookId) => {
        try {
            setIsLoading(true);
            let responce = await axios.get(`http://localhost:5000/api/v1/book/${bookId}`)
            setBookById(responce.data?.data)
        } catch (error) {
            console.log(error);

        } finally {
            setIsLoading(false);
        }
    }

    const fetchAllBooks = async () => {
        try {
            setIsLoading(true);
            let responce = await axios.get("http://localhost:5000/api/v1/book")
            setAllBooks(responce.data?.data)
        } catch (error) {

        } finally {
            setIsLoading(false);
        }
    }

    const deleteBook = async (id) => {
        try {
            const responce = await axios.delete(`http://localhost:5000/api/v1/book/${id}`)
            console.log(responce.data);
            setShowAlert(true);
            setAlertMsg("🗑️ Book deleted successfully!")
            navigate("/");

        } catch (error) {

        }

    }

    const createBook = async () => {
        try {
            setIsLoading(true);
            const responce = await axios.post("http://localhost:5000/api/v1/book", formData);
            setShowAlert(true);
            setAlertMsg("✅ Book created successfully!")
            navigate("/");

        } catch (error) {

        } finally {
            setFormData(initialFormData)
            setIsLoading(false);
        }
    }

    const registerUser = async () => {
        try {
            setIsLoading(true);
            await axios.post("http://localhost:5000/api/v1/auth/register", registerFormData)
            setRegisterFormData(initialRegisterFormData);
            setShowAlert(true);
            setAlertMsg("Account Created Successfully");
            navigate("/login");
        } catch (error) {
        } finally {
            setIsLoading(true);
        }
    }

    const loginUser = async () => {
        try {
            setIsLoading(true);
            let responce = await axios.post("http://localhost:5000/api/v1/auth/login", loginFormData)
            localStorage.setItem("token", responce.data);
            setLoginFormData(initialLoginFormData)
            setShowAlert(true);
            setAlertMsg("LoggedIn Successfully");
            navigate("/");
        } catch (error) {
        } finally {
            setIsLoading(true);
        }
    }

    const checkAuth = async () => {
        try {
            const responce = await axios.post("http://localhost:5000/api/v1/auth/check-auth", { token: localStorage.getItem("token") })
            if (!responce.data.success) {
                navigate("/login");
            }

        } catch (error) {
        }
    }


    const logout = async () => {
        localStorage.removeItem("token");
        navigate("/login");
    }

    useEffect(() => {
        setTimeout(() => {
            setShowAlert(false);
        }, 3000);
    }, [showAlert])


    return (
        <GlobalState.Provider value={{ allBooks, isLoading, fetchAllBooks, formData, setFormData, createBook, deleteBook, fetchBookDataById, bookById, showAlert, alertMsg, updateBook, registerFormData, setRegisterFormData, registerUser, loginUser, loginFormData, setLoginFormData, checkAuth, logout, logout }}>
            {children}
        </GlobalState.Provider>
    )
}

export default GlobalContext
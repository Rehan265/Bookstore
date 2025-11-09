import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import CreateBook from './pages/CreateBook'
import Books from './pages/Books'
import BookDetails from './pages/BookDetails'
import { useContext, useEffect } from 'react'
import { GlobalState } from './context/GlobalCOntext'
import Toast from './components/Toast'
import UpdateBook from './pages/UpdateBook'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  const { showAlert, checkAuth } = useContext(GlobalState)

  useEffect(() => {
    checkAuth()
  }, [])
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Books />} />
        <Route path='/create-book' element={<CreateBook />} />
        <Route path='/book/:id' element={<BookDetails />} />
        <Route path='/update-book/:id' element={<UpdateBook />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>

      {
        showAlert && <Toast />
      }


    </>
  )
}

export default App

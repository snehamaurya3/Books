import './App.css'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'

import List from './component/List'
import Update from './component/Update'
import Create from './component/Create'
import React from 'react'

export default function App() {
  return (
    <Router>
    <div className='container mt-4'>
      <h1 className='text-center mb-4'>Book Manager</h1>
      <nav className='mb-4'>
        <Link to ="/" className='btn btn-info me-2'>Book List</Link>
        <Link to="/create" className='btn btn-success me-2'>Add Book</Link>
      </nav>
      {/* <Create />
      <Update />
      <List /> */}
      <Routes>
        <Route path='/' element={<List/>} />
        <Route path='/create' element={<Create/>} />
        <Route path='/update/:id' element={<Update />} />
      </Routes>
    </div>
    </Router>

  )
}

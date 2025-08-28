import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


export default function Update(){
  const {id}=useParams()
  const navigate=useNavigate()
  const API_URL="https://books-1-w15n.onrender.com/books"
  const[formData,setFormData]=useState({
        title:"",
        author:"",
        year :""
      })

  useEffect(()=>{
    axios.get(`${API_URL}/${id}`)
    .then(res=>setFormData(res.data))
  },[id])
  const handleSubmit=async(e)=>{
    e.preventDefault()
    await axios.put(`${API_URL}/${id}`,formData)
      navigate("/")
    }

  return (
    
     <div className='card p-3 shadow'>
      <h3>Update Book</h3>
      <form onSubmit={handleSubmit}>
     Title: <input type='text'  
     placeholder='enter title'
     value={formData.title}
     onChange={e=>setFormData({...formData,title:e.target.value})}
     className='form-control mb-2'
     required/>   <br />
     Author: <input type='text'  
     placeholder='enter author'
     value={formData.author}
      onChange={e=>setFormData({...formData,author:e.target.value})}
     className='form-control mb-2'
     required />   <br />
     Year: <input type='number'  
     placeholder='enter year'
     value={formData.year}
      onChange={e=>setFormData({...formData,year:e.target.value})}
     className='form-control mb-2'
     required />   <br />
      <button className='btn btn-primary'>Update Book</button>
      </form>
    </div>
  )
}

import {useState,useEffect} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function List(){
    const [books,setBooks]=useState([])

    //this API we have taken from the render where we deployed our backend
    const API_URL = 'https://books-1-w15n.onrender.com/books'
    useEffect(()=>{
        axios.get(API_URL)
            .then(res=> setBooks(res.data))
    },[])
    const handleDelete=async(id)=>{
        await axios.delete(`${API_URL}/${id}`)
        setBooks(books.filter((b)=>b._id !==id))
    }
  return (
    <table className='table table-striped table-hover'>
        <thead>
            <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Year</th>
                <th style={{width: '180px'}}>Action</th>
            </tr>
        </thead>
        <tbody>
            {books.map((book)=>(
                <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td><Link to={`/update/${book._id}`} className='btn btn-warning btn-sm'>edit</Link>
                  {/* <td><button className='btn btn-warning btn-sm'>edit</button>   */}
                <button onClick={()=>{
                    handleDelete(book._id)
                }}
                 className='btn btn-danger btn-sm'>delete</button></td>
                </tr>
            ))}
        </tbody>
    </table>
  )
}

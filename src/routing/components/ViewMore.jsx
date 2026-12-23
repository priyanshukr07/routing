import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewMore = () => {
    const [data,setData] = useState({})
   const {id} =  useParams()
   console.log(id)

   useEffect(()=>{
    const fetchData = async()=>{
        const res = await axios.get(`https://dummyjson.com/products/${id}`)
        console.log(res)
        setData(res.data)
    }
    fetchData()
   },[])
   console.log(data)
  return (
    <div>
        <img src={data.thumbnail} alt="" />
        <h1>{data.title}</h1>
        <i>{data.price}</i>
    </div>
  )
}

export default ViewMore
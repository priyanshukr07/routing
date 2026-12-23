import React from 'react'
import { Navigate } from 'react-router-dom'

const Notification = () => {
    const isLoggedIn = true

    if(!isLoggedIn){
        return <Navigate to={'/login'} />
    }
  return (
    <div>Notification</div>
  )
}

export default Notification
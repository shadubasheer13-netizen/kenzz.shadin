import React  from 'react'
import { Navigate } from 'react-router-dom'

function ProtuctedRoute({children}) {
    const user = JSON.parse(localStorage.getItem("loggedInUser")) || null

    if (!user || !user.isAdmin ) {
        return <Navigate to="/"/>
    }
  return children
}

export default ProtuctedRoute

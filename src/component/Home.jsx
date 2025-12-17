import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-5 text-center">
        
        <h1 className="mb-4 text-primary">🏠 Home Page</h1>
        
        <p className="lead mb-4">
          Welcome to the Home Page. Click below to navigate to the Users page.
        </p>

        <Link to="/user" className="btn btn-primary btn-lg">
          Go to Users Page
        </Link>

      </div>
    </div>
  )
}

export default Home

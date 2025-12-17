import React from 'react'
import { Link } from 'react-router-dom';

const UserCard = ({user}) => {
  return (
    <Link to={`/user/${user.id}`} className="card bg-warning m-auto shadow-lg" style={{ width: '18rem', listStyleType: 'none', textDecoration: 'none', color: 'inherit' }}>
        <div className="card-body">
            <div className="text-center">
              <div 
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-2"
                style={{ width: '70px', height: '70px', fontSize: '1.8rem' }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h6 className="fw-bold text-dark">Profile</h6>
            </div>
            <h5 className="card-title">{user.name}</h5>
            <h6 className="card-subtitle mb-2 text-muted">{user.email}</h6>
            <p className="card-text">{user.city}</p>
            {/* <Link to={`/user/${user.id}`}>
              <button className='btn btn-primary'>View</button>
            </Link> */}
        </div>
    </Link>
  )
}

export default UserCard
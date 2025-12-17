import React, { useContext } from 'react'
import UserCard from './Usercard'
import Search from './Search'
import { Link, useNavigate } from 'react-router-dom'
import {DataContext} from '../context/DataContext'

const Users = () => {
  const navigate = useNavigate();
  const {searchResult, setSearch} = useContext(DataContext);

  const handleHomeNavigation = () => {
    navigate('/');
  }
  
  return (
    <div className="container mt-5">
      <h1>Users</h1>
      <button onClick={handleHomeNavigation}>Click to navigate Home page</button>
      <Search setSearch={setSearch} />
      <Link to='/user/add'>
        <button className='btn btn-success mb-3'>Add User</button>
      </Link>
      <div className="row">
        <div className="col-12 mb-4">
          <h2 className="text-center text-primary mb-4">Users List</h2>
        </div>
        
        {
          searchResult.length ? (
            searchResult.map((user) => (
              <div key={user.id} className="col-md-4 col-lg-3 mb-4">
                <UserCard user={user} />
              </div>
            ))
          ) : (
            <h3>No Users Found</h3>
          )
        }

        {}
      </div>
    </div>
  )
}

export default Users
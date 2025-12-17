import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { DataContext } from '../context/DataContext'

const AddUser = () => {
  const {setAddName, setAddEmail, setAddCity, handleAddUser} = useContext(DataContext);
  return (
    <div>
        <h1>Add user in this page</h1>
        <input type='name' placeholder='Enter User Name' onChange={e => setAddName(e.target.value)} />
        <input type='email' placeholder='Enter User Email' onChange={e => setAddEmail(e.target.value)} />
        <input type='text' placeholder='Enter User City' onChange={e => setAddCity(e.target.value)} />
        <Link to='/user'>
          <button className='btn btn-primary' onClick={handleAddUser}>Add User</button>
        </Link>
       
    </div>
  )
}

export default AddUser
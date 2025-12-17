import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DataContext } from '../context/DataContext'

const DeleteUser = () => {
    const {users, handleDeleteUser} = useContext(DataContext);
    const {id} = useParams()
    const user = users.find(u => u.id === parseInt(id))

    return (
        <div>
            <h1>Are you sure want to delete user: {user.name}</h1>
            <div>
                <Link to={`/user/${user.id}`} className='btn btn-secondary'>Cancel</Link>
                <Link to='/user'><button className='btn btn-danger' onClick={() => {handleDeleteUser(user.id)}}>Delete</button></Link>
            </div>
        </div>
    )
}

export default DeleteUser

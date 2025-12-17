import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom';
import { DataContext } from '../context/DataContext';

const Userpage = () => {
    const {users} = useContext(DataContext);
    const {id} = useParams();
    const user = users.find(u => u.id === parseInt(id))
    return (
        <div className='bg-warning rounded mt-3 p-5'>
            <div 
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-2"
                style={{ width: '70px', height: '70px', fontSize: '1.8rem' }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
            <h1>{user.name}</h1>
            <h2>{user.email}</h2>
            <h3>{user.city}</h3>
            <div>
                <Link to={`/user/edit/${user.id}`}>
                    <button className='btn btn-primary'>Edit</button>
                </Link>
                <Link to={`/user/delete/${user.id}`}>
                    <button className='btn btn-danger ms-2'>Delete</button>
                </Link>
            </div>
            <Link to='/user' className='btn btn-secondary mt-3'>Go Back</Link>
        </div>
    )
}

export default Userpage
import React, {useContext, useEffect} from 'react'
import { Link, useParams } from 'react-router-dom'
import { DataContext } from '../context/DataContext';

const EditUser = () => {
    const {users, handleEditUser, setEditUserName, setEditUserEmail, setEditUserCity, editUserName, editUserEmail, editUserCity} = useContext(DataContext)
    const { id } = useParams();

    useEffect(() => {
        const user = users.find(u => u.id === parseInt(id));
        if (user) {
        setEditUserName(user.name);
        setEditUserEmail(user.email);
        setEditUserCity(user.city);
        }
    }, [id, users]);

    return (
        <div>
            <h1>Edit user in this page</h1>
            <input type='name' placeholder='Enter User Name' onChange={e => setEditUserName(e.target.value)} value={editUserName}/>
            <input type='email' placeholder='Enter User Email' onChange={e => setEditUserEmail(e.target.value)} value={editUserEmail}/>
            <input type='text' placeholder='Enter User City' onChange={e => setEditUserCity(e.target.value)} value={editUserCity}/>
            <Link to='/user'>
            <button className='btn btn-primary' onClick={() => handleEditUser(id)}>Confirm</button>
            </Link>
        </div>
    )
}

export default EditUser
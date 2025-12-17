import React, { createContext, useState, useEffect } from 'react'

export const DataContext = createContext({})

export const DataProvider = ({children}) => {
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('users');
        return savedUsers ? JSON.parse(savedUsers) : [
          {
            "id": 1,
            "name": "John",
            "email": "john@gmail.com",
            "city": "Chennai"
          },
          {
            "id": 2,
            "name": "smith",
            "email": "smith@gmail.com",
            "city": "Chennai"
          },
          {
            "id": 3,
            "name": "laura",
            "email": "laura@gmail.com",
            "city": "Coimbatore"
          },
          {
            "id": 4,
            "name": "mike",
            "email": "mike@gmail.com",
            "city": "Trichy"
          },
        ];
      });
      const [search, setSearch] = useState('')
      const [searchResult, setSearchResult] = useState(users)
      const [addName, setAddName] = useState('')
      const [addEmail, setAddEmail] = useState('')
      const [addCity, setAddCity] = useState('')
      const [editUserName, setEditUserName] = useState('')
      const [editUserEmail, setEditUserEmail] = useState('')
      const [editUserCity, setEditUserCity] = useState('')

      useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  },[users]);
  

  useEffect(() => {
    const result = users.filter(user => user.name.toLowerCase().includes(search.toLowerCase()) || user.city.toLowerCase().includes(search.toLowerCase()))
    setSearchResult(result)
  },[search, users])

  const handleAddUser = () => {
    const id = users.length + 1;
    const newUser = {
      id: id,
      name: addName,
      email: addEmail,
      city: addCity
    }
    setUsers([...users, newUser])
    console.log(users);
    
    setAddName('')
    setAddEmail('')
    setAddCity('')
  }

  const handleEditUser = (id) => {
    const updatedUsers = users.map(u => 
      u.id === parseInt(id)
        ? { ...u, name: editUserName, email: editUserEmail, city: editUserCity }
        : u
    );

    setUsers(updatedUsers);

    setEditUserName('')
    setEditUserEmail('')
    setEditUserCity('')
  }

  const handleDeleteUser = (id) => {
    const nonDeletedUsers = users.filter(user => user.id !== parseInt(id))
    setUsers(nonDeletedUsers)
  }

  return (
    <DataContext.Provider value={{
        users, setUsers, searchResult, setSearchResult, search, setSearch,
        setAddName, setAddEmail, setAddCity, handleAddUser,
        editUserName, editUserEmail, editUserCity, setEditUserName, setEditUserEmail, setEditUserCity, handleEditUser,
        handleDeleteUser
    }}>
        {children}
    </DataContext.Provider>
  )
}
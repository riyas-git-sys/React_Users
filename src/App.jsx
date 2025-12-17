import { useState, useEffect } from 'react'
import './App.css'
import Users from './component/Users'
import 'bootstrap/dist/css/bootstrap.min.css';
import Search from './component/Search';
import { Routes, Route } from 'react-router-dom';
import Userpage from './component/Userpage';
import Home from './component/Home';
import Error from './component/Error';
import AddUser from './component/AddUser';
import EditUser from './component/EditUser';
import DeleteUser from './component/DeleteUser';
import { DataProvider } from './context/DataContext';

function App() { 

  return (
    <DataProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/user'>
          <Route index element={<Users />} />
          <Route path=':id' element={<Userpage />} />
          <Route path='add' element={<AddUser />} />
          <Route path='edit/:id' element={<EditUser />} />
          <Route path='delete/:id' element={<DeleteUser />} />
        </Route>
        <Route path='*' element={<Error />} />
      </Routes>
      
    </DataProvider>
  )
}

export default App

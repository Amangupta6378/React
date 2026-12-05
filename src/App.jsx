// import React, { useState } from 'react';

import { Link, NavLink, Route, Routes } from 'react-router-dom';


import AddUser2 from './API/AddUser2';
import Api from './API/Api';
import EditUser from './API/EditUser';





const App = () => {

  return (


    // <SubjectContext.Provider  >
    <div>

      <ul style={{display:'flex', textDecoration:'none', justifyContent:'space-around'}}>
        <li style={{textDecoration:'none'}}>
          <NavLink to="/">UserList</NavLink>
        </li>
        <li>
          <NavLink to="/add">Add User</NavLink>
        </li>
      </ul>

      <Routes>
        {/* <Route path='/' element={<Home/>} />
            <Route path='/user/about' element={<About/>} />
            <Route path='/name/profile' element={<Profile/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/users' element={<User/>} />
            <Route path='/users/:id' element={<UserDetails/>} />
            <Route path='/*' element={<Page_not_found/>} /> */}
        <Route path='/' element={<Api />} />
        <Route path='/addUser' element={<AddUser2 />} />
        <Route path='/edit/:id' element={<EditUser />} />

      </Routes>
{/* 
      <h1>Api</h1> */}

      {/* <Api />
      <AddUser2 /> */}


    </div>
    // </SubjectContext.Provider>


  )
}

export default App

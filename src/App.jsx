// import React, { useState } from 'react';

import {  NavLink, Route, Routes } from 'react-router-dom';


import AddUser2 from './API/AddUser2';
import Api from './API/Api';
import EditUser from './API/EditUser';
import Header from './redux-component/Header';
import Product from './redux-component/Product';
import { useDispatch } from 'react-redux';
import {clearItem } from './redux-toolkit/slice'





const App = () => {

  const dispatch = useDispatch()

  return (


    // <SubjectContext.Provider  >
    <div>

      {/* <ul style={{display:'flex', textDecoration:'none', justifyContent:'space-around'}}>
        <li style={{textDecoration:'none'}}>
          <NavLink to="/">UserList</NavLink>
        </li>
        <li>
          <NavLink to="/add">Add User</NavLink>
        </li>
      </ul> */}

      {/* <Routes>
        <Route path='/' element={<Home/>} />
            <Route path='/user/about' element={<About/>} />
            <Route path='/name/profile' element={<Profile/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/users' element={<User/>} />
            <Route path='/users/:id' element={<UserDetails/>} />
            <Route path='/*' element={<Page_not_found/>} />
        <Route path='/' element={<Api />} />
        <Route path='/addUser' element={<AddUser2 />} />
        <Route path='/edit/:id' element={<EditUser />} />

      </Routes> */}
{/* 
      <h1>Api</h1> */}

      {/* <Api />
      <AddUser2 /> */}

      <Header/>
      <h1>Redux Toolkit</h1>
      <button className='cart-btn' onClick={()=>dispatch(clearItem())}>Clear Cart</button>
      <Product/>


    </div>
    // </SubjectContext.Provider>


  )
}

export default App

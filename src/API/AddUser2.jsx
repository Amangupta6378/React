import React, { useState } from 'react'

const AddUser2 = () => {

    const[name,setName]=useState('')
    const[age,setAge]=useState('')
    const[email,setEmail]=useState('')

    const addUser = async ()=>{
        console.log(name,age,email)
        const url = "http://localhost:3000/students";
        let response = await fetch(url,{
            method:'Post',
            body:JSON.stringify({name,age,email})
        });
        response = await response.json();
        if(response){
            alert('User Added..')
        }
        else{
            console.log("Error in adding data")
        }
    }
  return (
    <div className='addUser'>
        <h1>Add User</h1>
      <input
      type='text'
      placeholder='Enter your name..'
      value={name}
      onChange={(event)=>setName(event.target.value)}
      />
      <br></br>
      <input
      type='text'
      placeholder='Enter your age..'
      value={age}
      onChange={(event)=>setAge(event.target.value)}
      />
      <br></br>
      <input
      type='text'
      placeholder='Enter your email..'
      value={email}
      onChange={(event)=>setEmail(event.target.value)}
      />
      <br></br>
      <button onClick={addUser}>Add User</button>
    </div>
  )
}

export default AddUser2

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditUser = () => {

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');

  const navigate = useNavigate()

  const { id } = useParams();
  const url = "http://localhost:3000/users/" + id
  console.log(url)

  const getUserData = async () => {
    let response = await fetch(url)
    response = await response.json();
    // console.log(response)
    setName(response.name)
    setAge(response.age)
    setEmail(response.email)
    
    
  }

  const updateUser = async ()=>{
    console.log(name,age,email);

    let response = await fetch(url,{
      method:'Put',
      body : JSON.stringify({name,age,email})
    })
    response = await response.json();
    console.log(response)
    if(response){
      alert("User updated successfully.")
      navigate('/')
    }
  }
  // console.log({name,age,email})

  useEffect(() => {
    getUserData();
  }, [])

  return (
    <div style={{ color: 'black', textAlign: 'center' }}>
      <h1>Edit User</h1>

      <input
        type='text'
        placeholder='Enter Your name..'
        value={name}
        onChange={(event)=>setName(event.target.value)}
      />
      <br></br>
      <input
        type='text'
        placeholder='Enter Your age..'
        value={age}
        onChange={(event)=>setAge(event.target.value)}
      />
      <br></br>
      <input
        type='text'
        placeholder='Enter Your email..'
        value={email}
         onChange={(event)=>setEmail(event.target.value)}
      />
      <br></br>
      <button onClick={updateUser}>Update</button>
    </div>
  )
}

export default EditUser

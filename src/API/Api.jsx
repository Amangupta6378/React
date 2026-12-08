import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
// import './App.css'
export default function App() {

  const [userData,setUserData]=useState([])
  const [loading,setLoading]=useState(true)

  const navigate = useNavigate()
 

  const url="http://localhost:3000/users";
      const getUserData = async()=>{    
    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    setUserData(response)
    setLoading(false)
    
  }
  useEffect(()=>{
    getUserData();
  },[])


  const deleteUser= async(id)=>{
    console.log(id)
    let response = await fetch(url +"/"+id,{
      method : 'delete'
    })

    response = await response.json();
    if(response){
      alert("Data Deleted Successfully");
      getUserData()
    }
  }

  const editUser = (id)=>{
    navigate("/edit/" + id)
    // console.log(id)
  }
  return (
    <div>
      <h1>Integrate JSON Server API and Loader</h1>
      <ul className="user-list user-list-head">
          <li>Id</li>
          <li>Name</li>
          <li>Age</li>
          <li>Action</li>

         </ul>
      {
        !loading?
        userData.map((user)=>(
         <ul key={user.name} className="user-list">
          <li>{user.id}</li>
          <li>{user.name}</li>
          <li>{user.age}</li>
          <div>
            <button onClick={()=>deleteUser(user.id)}>Delete</button>
            <button onClick={()=>editUser(user.id)}>Edit User</button>
          </div>

         </ul>
        ))
        :<h1>Data Loading...</h1>
      }
   
    </div>
  )
}
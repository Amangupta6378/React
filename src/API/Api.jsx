import React,{useEffect, useState} from 'react'

const Api = () => {
    const[userData, setUserData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const getUserData = async ()=>{
            const url = 'https://dummyjson.com/users';

            let response = await fetch(url);
            response = await response.json()
            console.log(response.users)
            setUserData(response.users)
            setLoading(false)
        }

        getUserData()
    },[])
  return (
    <div>
        <h1>API JSON DATA</h1>

        <ul className='user-list-head'>
            <li>FirstName</li>
            <li>LastName</li>
            <li>Age</li>
            <li>Email</li>
        </ul>

        {
            !loading ?
            userData.map((user)=>(
                <ul key={user.id} className='user-list'>
                    <li>{user.firstName}</li>
                    <li>{user.lastName}</li>
                    <li>{user.age}</li>
                    <li>{user.email}</li>

                </ul>
            ))
            :
            <h1>Data Loading...</h1>
        }
    </div>
  )
}

export default Api

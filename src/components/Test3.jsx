import React, { useEffect, useState } from 'react'

const Test3 = () => {
    const[user,setUser]=useState([]);

    useEffect(()=>{
        async function userList(){
            let uList = await fetch("https://jsonplaceholder.typicode.com/users");
            let nm = await uList.json();
            console.log(nm);
            setUser(nm);
        }
        userList();
    },[user]);
  return (
    <div>
      <ul>
        {user.map((item) => (
            <li>{item.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Test3

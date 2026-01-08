import { useState } from 'react'

const Test2 = () => {
  const [name,setName] = useState("hello");

  function handleClick(){
    let nm = "Mrunal";
    setName(nm);
  }

  return (
    <div>
     <p>hi {name}</p>
     <button onClick={handleClick}>Click Me</button>
    </div>
  )
}

export default Test2

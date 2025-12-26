import {useEffect, useState} from "react"

function User() {

  const[message, setMessage] = useState("This YungDriver");
  console.log(process.env.REACT_APP_API_URL)
  useEffect(()=>{
    fetch(`${process.env.RECT_APP_API_URL}/api/hello`)
    .then((res)=> res.json())
    .then((data)=>setMessage(data.message))
  },[])
  return (
      <h1>{message}</h1>
  )
}

export default User;

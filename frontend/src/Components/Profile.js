import {useEffect, useState} from "react";
import { Link } from "react-router-dom";

const Profile = ()=>{

    const[users, setUsers] = useState([]);
    const getUsers = async () => {
        try {
          const res = await fetch("http://localhost:5000/getusers");
          const data = await res.json();
          setUsers(data);
        } catch (err) {
          console.error(err);
        }
      };

    useEffect(()=>{
        getUsers();
    },[])


    const handleDelete= ()=>{
        alert("Delete")
    }

    return(
        <div>
            <h2>User List</h2>
            <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>

        </thead>
        <tbody>
            {
                users.map((user)=>(
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.address}</td>
                        <td><Link to={`/edit/${user.id}`}>Edit</Link> || 
                        <button onClick={()=> handleDelete(user.id)}
                            style={{border: "none", background: "none", color: "red", cursor: "pointer"}}>Delete</button></td>
                    </tr>
                ))
            }
        </tbody>
        </table>
        </div>
    )



}

export default Profile;
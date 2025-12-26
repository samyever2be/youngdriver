import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const AddUser = ({ refreshUsers }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [age, setAge] = useState("");

  const navigate = useNavigate();

  const handleSave = async () => {
    if (!name || !email || !address) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("/adduser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email,age, address }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Server Error");
      }

      const data = await res.json();
      console.log("Inserted:", data);
      alert("Inserted into MySQL database");

      // Clear input fields
      setName("");
      setEmail("");
      setAge("");
      setAddress("");   

      // Optionally refresh parent user list
      if (refreshUsers) refreshUsers();
      navigate("/Profile"); 
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <div>
      <label> Name: </label><br/>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
     
      </div>
      <div>
     
      <label>  Email Address:  </label> <br />
        <input
          type="text"
          placeholder="Enter Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
     </div>
      <div>
      <label>
        Age: </label>
        <br />
        <input
          type="text"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
     
     </div>
     <div>
      <label>
        Address: </label><br/>
        <textarea
          placeholder="Enter Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
     
      </div>
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default AddUser;

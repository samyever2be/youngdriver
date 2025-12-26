import ReactDOM from "react-dom/client";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import AddUser from "./Components/AddUser";
import Dashboard from "./Components/Dashboard";
import Profile from "./Components/Profile";
import Login from "./Components/Login";
import Edit from "./Components/Edit";

import './App.css'
import Sidebar from "./Components/Sidebar";

function App() { 
  return (
    <>
      <BrowserRouter>
      <Header/>
      <div className="app-layout">
        <Sidebar/>
        <main className="page-content">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/adduser" element={<AddUser />} />
              <Route path="/edit/:id" element={<Edit />}/>
              <Route path="/login" element={<Login />} />
            </Routes>
            </main>
        </div>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App;

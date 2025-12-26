
import { Link } from "react-router-dom";
const Sidebar = ()=>{
        return(
            <div className="sidebar">
                <ul>
                    <li><Link to="/dashboard">Dashboard</Link></li>
                    <li><Link to="/adduser">AddUser</Link></li>
                    <li><Link to="/profile">User List</Link></li>
                </ul>
            </div>
        )
}

export default Sidebar;
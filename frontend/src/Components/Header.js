
import { Link } from "react-router-dom";
const Header = ()=>{
    return(
        <>
            <div className="header">
                <div className="header-wrapper">
                    <div className="logo">
                        Logo
                    </div>
                    <div className="menu-wrapper">
                    <h2>Header</h2>
                    <nav>
                        <ul>
                            <Link to="/adduser">Register</Link>
                            <Link to="/login">Login</Link>
                        </ul>
                    </nav>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header;
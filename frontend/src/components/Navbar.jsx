import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

//Navbar
//Displays brand link and conditional navigation links based on auth status.
const Navbar = () =>{
    const {user, logout} = useAuth();
    const navigate = useNavigate ();

    const handleLogout = () =>{
        logout();
        navigate('/login');
    };
    return(
        <nav className="navbar">
            <Link to={user ? '/dashboard' : '/login'} className="navbar-brand">
                Pro-Tasker
            </Link>
            <div className="navbar-links">
                {user ? (
                    <>
                        <span className="navbar-user">Hi, {user.username}</span>
                        <Link to="/dashboard" className="nav-link">
                            Dashboard
                        </Link>
                        <button onClick={handleLogout} className="btn btn-outline">
                            Logout
                        </button>
                    </>
                ):(
                    <>
                        <Link to="/login" className="nav-link"> 
                            Login
                        </Link>
                        <Link to="/register" className="btn btn-primary">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};
export default Navbar;
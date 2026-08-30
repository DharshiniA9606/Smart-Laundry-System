import "../styles/navbar.css";
import { FaBell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const user = localStorage.getItem("userName");

    function logout() {

        localStorage.clear();

        navigate("/");

    }

    return (

        <div className="navbar">

            <h2>Smart Laundry</h2>

            <div className="navbar-right">

                <FaBell className="nav-icon"/>

                <div className="user">

                    <FaUserCircle size={28}/>

                    <span>{user}</span>

                </div>

                <button onClick={logout}>

                    <FaSignOutAlt/>

                    Logout

                </button>

            </div>

        </div>

    );

}

export default Navbar;
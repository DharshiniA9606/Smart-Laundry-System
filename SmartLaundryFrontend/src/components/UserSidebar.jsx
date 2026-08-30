import {
    FaHome,
    FaTshirt,
    FaClipboardList,
    FaTools,
    FaExclamationCircle,
    FaStar,
    FaBell,
    FaUser
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

import "../styles/sidebar.css";

function UserSidebar() {

    return (

        <div className="sidebar">

            <NavLink to="/user/dashboard"> <FaHome/> Dashboard </NavLink>

            <NavLink to="/user/machines"> <FaTshirt/> Machines </NavLink>

            <NavLink to="/user/bookings"> <FaClipboardList/> My Bookings </NavLink>

            <NavLink to="/user/maintenance"> <FaTools/> Maintenance </NavLink>

            <NavLink to="/user/complaints"> <FaExclamationCircle/> Complaints </NavLink>

            <NavLink to="/user/feedback"> <FaStar/> Feedback </NavLink>

            <NavLink to="/user/notifications"> <FaBell/> Notifications </NavLink>

            <NavLink to="/user/profile"> <FaUser/> Profile </NavLink>

        </div>

    );

}

export default UserSidebar;
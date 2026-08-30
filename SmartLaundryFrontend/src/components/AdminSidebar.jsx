import {
    FaHome,
    FaUsers,
    FaTshirt,
    FaClipboardList,
    FaTools,
    FaBell,
    FaStar,
    FaExclamationTriangle
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

import "../styles/sidebar.css";

function AdminSidebar() {

    return (

        <div className="sidebar">

            <NavLink to="/admin/dashboard"> <FaHome/> Dashboard </NavLink>

            <NavLink to="/admin/users"> <FaUsers/> Users </NavLink>

            <NavLink to="/admin/machines"> <FaTshirt/> Machines </NavLink>

            <NavLink to="/admin/bookings"> <FaClipboardList/> Bookings </NavLink>

            <NavLink to="/admin/maintenance"> <FaTools/> Maintenance </NavLink>

            <NavLink to="/admin/complaints"> <FaExclamationTriangle/> Complaints </NavLink>

            <NavLink to="/admin/feedback"> <FaStar/> Feedback </NavLink>

            <NavLink to="/admin/notifications"> <FaBell/> Notifications </NavLink>

        </div>

    );

}
export default AdminSidebar;
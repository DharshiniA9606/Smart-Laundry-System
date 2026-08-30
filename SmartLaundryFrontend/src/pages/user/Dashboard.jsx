import { useEffect, useState } from "react";
import UserLayout from "../../layouts/UserLayout";
import DashboardCard from "../../components/DashboardCard";
import BookingCalendar from "../../components/BookingCalendar";
import Loader from "../../components/Loader";

import {
    FaClipboardList,
    FaTshirt,
    FaBell,
    FaTools
} from "react-icons/fa";

import { getDashboardStats } from "../../services/dashboardService";
import { getMyBookings } from "../../services/bookingService";

function Dashboard() {

    const [stats, setStats] = useState(null);
    const [bookings, setBookings] = useState([]);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        loadDashboard();
        loadBookings();
    }, []);

    function loadDashboard() {

        getDashboardStats()
            .then((res) => {
                setStats(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }

    function loadBookings() {

        getMyBookings(userId)
            .then((res) => {
                setBookings(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }

    if (!stats) {
        return <Loader />;
    }

    return (

        <UserLayout>

            <h2>Welcome, {localStorage.getItem("name")} 👋</h2>

            <p>Manage your laundry bookings quickly and efficiently.</p>

            <div className="dashboard-grid">

                <DashboardCard
                    title="Bookings"
                    value={stats.totalBookings}
                    icon={<FaClipboardList />}
                    color="#2563EB"
                />

                <DashboardCard
                    title="Available"
                    value={stats.availableMachines}
                    icon={<FaTshirt />}
                    color="#10B981"
                />

                <DashboardCard
                    title="In Use"
                    value={stats.inUseMachines}
                    icon={<FaBell />}
                    color="#F59E0B"
                />

                <DashboardCard
                    title="Completed"
                    value={stats.completedBookings}
                    icon={<FaTools />}
                    color="#EF4444"
                />

            </div>

            <div className="calendar-card">

    <div className="calendar-header">

        <h3>📅 Booking Calendar</h3>

        <p>Machine reservations for this month</p>

    </div>

    <BookingCalendar bookings={bookings}/>

</div>

        </UserLayout>

    );

}

export default Dashboard;
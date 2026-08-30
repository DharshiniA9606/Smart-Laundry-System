import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import DashboardCard from "../../components/DashboardCard";
import BookingCalendar from "../../components/BookingCalendar";
import Loader from "../../components/Loader";

import {
    FaUsers,
    FaClipboardList,
    FaTshirt,
    FaTools
} from "react-icons/fa";

import { getDashboardStats } from "../../services/dashboardService";
import { getAllBookings } from "../../services/bookingService";

function Dashboard() {

    const [stats, setStats] = useState(null);
    const [bookings, setBookings] = useState([]);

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

        getAllBookings()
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

        <AdminLayout>

            <h2>Admin Dashboard</h2>

            <p>Monitor machines, bookings and users.</p>

            <div className="dashboard-grid">

                <DashboardCard
                    title="Users"
                    value={stats.totalUsers}
                    icon={<FaUsers />}
                    color="#2563EB"
                />

                <DashboardCard
                    title="Machines"
                    value={stats.totalMachines}
                    icon={<FaTshirt />}
                    color="#10B981"
                />

                <DashboardCard
                    title="Bookings"
                    value={stats.totalBookings}
                    icon={<FaClipboardList />}
                    color="#F59E0B"
                />

                <DashboardCard
                    title="Machines In Use"
                    value={stats.inUseMachines}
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

        </AdminLayout>

    );

}

export default Dashboard;
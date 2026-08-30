import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import MyBookings from "./pages/user/MyBookings";
import UserDashboard from "./pages/user/Dashboard";
import AdminDashboard from "./pages/admin/Dashboard";
import UserMachines from "./pages/user/Machines";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Machines from "./pages/admin/Machines";
import AdminBookings from "./pages/admin/Bookings";
import Notifications from "./pages/user/Notifications";
import UserComplaints from "./pages/user/Complaints";
import Maintenance from "./pages/user/Maintenance";
import AdminMaintenance from "./pages/admin/Maintenance";
import UserFeedback from "./pages/user/Feedback";
import AdminFeedback from "./pages/admin/Feedback";
import Users from "./pages/admin/Users";
import Profile from "./pages/user/Profile";
import AdminNotifications from "./pages/admin/Notifications";
import AdminComplaints from "./pages/admin/Complaints";
function App() {

    return (

        <Routes>

            <Route path="/" element={<Login />} />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/user/dashboard"
                element={
                    <ProtectedRoute role="USER">
                        <UserDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRoute role="ADMIN">
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={<NotFound />}
            />
            <Route
    path="/admin/machines"
    element={
        <ProtectedRoute role="ADMIN">
            <Machines />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/machines"
    element={
        <ProtectedRoute role="USER">
            <UserMachines />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/bookings"
    element={
        <ProtectedRoute role="USER">
            <MyBookings />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/bookings"
    element={
        <ProtectedRoute role="ADMIN">
            <AdminBookings />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/notifications"
    element={
        <ProtectedRoute role="USER">
            <Notifications />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/complaints"
    element={
        <ProtectedRoute role="USER">
            <UserComplaints />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/maintenance"
    element={
        <ProtectedRoute role="USER">
            <Maintenance />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/maintenance"
    element={
        <ProtectedRoute role="ADMIN">
            <AdminMaintenance />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/feedback"
    element={
        <ProtectedRoute role="USER">
            <UserFeedback/>
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/feedback"
    element={
        <ProtectedRoute role="ADMIN">
            <AdminFeedback />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/users"
    element={
        <ProtectedRoute role="ADMIN">
            <Users />
        </ProtectedRoute>
    }
/>
<Route
    path="/user/profile"
    element={
        <ProtectedRoute role="USER">
            <Profile/>
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/notifications"
    element={
        <ProtectedRoute role="ADMIN">
            <AdminNotifications/>
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/complaints"
    element={
        <ProtectedRoute role="ADMIN">
            <AdminComplaints />
        </ProtectedRoute>
    }
/>
        </Routes>

    );

}

export default App;
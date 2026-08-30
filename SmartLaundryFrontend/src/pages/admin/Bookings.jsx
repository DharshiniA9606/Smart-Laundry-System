import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";
import {
    getAllBookings,
    completeBooking
} from "../../services/bookingService";

import "../../styles/booking.css";

function Bookings() {

    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("ALL");

    useEffect(() => {
        loadBookings();
    }, []);

    useEffect(() => {
        filterBookings();
    }, [search, status, bookings]);

    function loadBookings() {

        getAllBookings()
            .then((res) => {
                setBookings(res.data);
            })
            .catch(() => {
                toast.error("Unable to load bookings");
            });

    }

    function filterBookings() {

        let data = [...bookings];

        if (search) {

            data = data.filter(b =>
                b.userName.toLowerCase().includes(search.toLowerCase()) ||
                b.machineNumber.toLowerCase().includes(search.toLowerCase())
            );

        }

        if (status !== "ALL") {

            data = data.filter(b => b.status === status);

        }

        setFilteredBookings(data);

    }

    function markCompleted(id) {

        completeBooking(id)
            .then(() => {

                toast.success("Booking Completed");

                loadBookings();

            })
            .catch(() => {

                toast.error("Operation Failed");

            });

    }

    return (

        <AdminLayout>

            <h2>Booking Management</h2>

            <div className="toolbar">

                <input
                    type="text"
                    placeholder="Search User / Machine"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="ALL">All</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>

            </div>

            <div className="table-container">

                <table>

                    <thead>

                        <tr>

                            <th>User</th>
                            <th>Machine</th>
                            <th>Date</th>
                            <th>Start</th>
                            <th>End</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredBookings.map((booking) => (

                                <tr key={booking.id}>

                                    <td>{booking.userName}</td>

                                    <td>{booking.machineNumber}</td>

                                    <td>{booking.bookingDate}</td>

                                    <td>{booking.startTime}</td>

                                    <td>{booking.endTime}</td>

                                    <td>

                                        <span
                                            className={`booking-status ${booking.status.toLowerCase()}`}
                                        >
                                            {booking.status}
                                        </span>

                                    </td>

                                    <td>

                                        {

                                            booking.status === "CONFIRMED" &&

                                            <button
                                                onClick={() => markCompleted(booking.id)}
                                            >
                                                Complete
                                            </button>

                                        }

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </AdminLayout>

    );

}

export default Bookings;
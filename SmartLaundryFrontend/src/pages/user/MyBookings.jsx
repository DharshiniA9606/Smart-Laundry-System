import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserLayout from "../../layouts/UserLayout";
import {
    getMyBookings,
    cancelBooking
} from "../../services/bookingService";

import "../../styles/booking.css";

function MyBookings() {

    const [bookings, setBookings] = useState([]);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        loadBookings();
    }, []);

    function loadBookings() {

        getMyBookings(userId)

            .then((res) => {

                setBookings(res.data);

            })

            .catch(() => {

                toast.error("Unable to load bookings");

            });

    }

    function handleCancel(id) {

        if (!window.confirm("Cancel this booking?")) {

            return;

        }

        cancelBooking(id)

            .then(() => {

                toast.success("Booking Cancelled");

                loadBookings();

            })

            .catch(() => {

                toast.error("Cancellation Failed");

            });

    }

    return (

        <UserLayout>

            <h2>My Bookings</h2>

            <div className="table-container">

                <table>

                    <thead>

                        <tr>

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

                            bookings.length === 0 ?

                                (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            style={{ textAlign: "center" }}
                                        >

                                            No Bookings Found

                                        </td>

                                    </tr>

                                )

                                :

                                bookings.map((booking) => (

                                    <tr key={booking.id}>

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

                                                    className="cancel-btn"

                                                    onClick={() => handleCancel(booking.id)}

                                                >

                                                    Cancel

                                                </button>

                                            }

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

            </div>

        </UserLayout>

    );

}

export default MyBookings;
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllNotifications,
    markAsRead
} from "../../services/notificationService";

import "../../styles/notification.css";

function Notifications() {

    const [notifications, setNotifications] = useState([]);
    const [filtered, setFiltered] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadNotifications();

    }, []);

    useEffect(() => {

        filterNotifications();

    }, [notifications, search]);

    function loadNotifications() {

        getAllNotifications()

            .then((res) => {

                setNotifications(res.data);

            })

            .catch(() => {

                toast.error("Unable to load notifications");

            });

    }

    function filterNotifications() {

        const data = notifications.filter(item =>

            item.title.toLowerCase().includes(search.toLowerCase()) ||

            item.message.toLowerCase().includes(search.toLowerCase())

        );

        setFiltered(data);

    }

    function readNotification(id) {

        markAsRead(id)

            .then(() => {

                toast.success("Notification marked as read");

                loadNotifications();

            })

            .catch(() => {

                toast.error("Unable to update notification");

            });

    }

    return (

        <AdminLayout>

            <div className="page-header">

                <h2>Notifications</h2>

            </div>

            <div className="toolbar">

                <input
                    placeholder="Search notifications..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="notification-grid">

                {

                    filtered.length === 0 ?

                        <div className="empty-card">

                            No Notifications

                        </div>

                        :

                        filtered.map(item => (

                            <div
                                className="notification-card"
                                key={item.id}
                            >

                                <div className="notification-header">

                                    <h3>{item.title}</h3>

                                    <span
                                        className={
                                            item.read
                                                ? "status completed"
                                                : "status pending"
                                        }
                                    >
                                        {item.read ? "Read" : "Unread"}
                                    </span>

                                </div>

                                <p>

                                    {item.message}

                                </p>

                                {

                                    !item.read &&

                                    <button
                                        className="approve-btn"
                                        onClick={() => readNotification(item.id)}
                                    >
                                        Mark as Read
                                    </button>

                                }

                            </div>

                        ))

                }

            </div>

        </AdminLayout>

    );

}

export default Notifications;
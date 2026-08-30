import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserLayout from "../../layouts/UserLayout";
import {
    getAllNotifications,
    markAsRead
} from "../../services/notificationService";

import "../../styles/notification.css";

function Notifications() {

    const [notifications, setNotifications] = useState([]);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        loadNotifications();
    }, []);

    function loadNotifications() {

        getAllNotifications(userId)
            .then((res) => {
                setNotifications(res.data);
            })
            .catch(() => {
                toast.error("Unable to load notifications");
            });

    }

    function handleRead(id) {

        markAsRead(id)
            .then(() => {
                loadNotifications();
            })
            .catch(() => {
                toast.error("Operation Failed");
            });

    }

    return (

        <UserLayout>

            <h2>Notifications</h2>

            <div className="notification-container">

                {

                    notifications.length === 0 ?

                        <p>No Notifications</p>

                        :

                        notifications.map((notification) => (

                            <div
                                key={notification.id}
                                className={
                                    notification.read
                                        ? "notification-card read"
                                        : "notification-card unread"
                                }
                            >

                                <h4>{notification.title}</h4>

                                <p>{notification.message}</p>

                                {

                                    !notification.read &&

                                    <button
                                        onClick={() => handleRead(notification.id)}
                                    >
                                        Mark as Read
                                    </button>

                                }

                            </div>

                        ))

                }

            </div>

        </UserLayout>

    );

}

export default Notifications;
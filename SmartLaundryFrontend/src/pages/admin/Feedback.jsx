import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";
import { getAllFeedback } from "../../services/feedbackService";

import "../../styles/feedback.css";

function Feedback() {

    const [feedbacks, setFeedbacks] = useState([]);
    const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);

    const [search, setSearch] = useState("");

    const [averageRating, setAverageRating] = useState(0);

    useEffect(() => {

        loadFeedback();

    }, []);

    useEffect(() => {

        filterFeedback();

    }, [search, feedbacks]);

    function loadFeedback() {

        getAllFeedback()

            .then((res) => {

                setFeedbacks(res.data);

                calculateAverage(res.data);

            })

            .catch(() => {

                toast.error("Unable to load feedback");

            });

    }

    function calculateAverage(data) {

        if (data.length === 0) {

            setAverageRating(0);

            return;

        }

        const total = data.reduce((sum, item) => sum + item.rating, 0);

        setAverageRating((total / data.length).toFixed(1));

    }

    function filterFeedback() {

        const data = feedbacks.filter(item =>

            item.userName.toLowerCase().includes(search.toLowerCase()) ||

            item.comments.toLowerCase().includes(search.toLowerCase())

        );

        setFilteredFeedbacks(data);

    }

    function stars(rating) {

        return "⭐".repeat(rating);

    }

    return (

        <AdminLayout>

            <div className="page-header">

                <h2>User Feedback</h2>

            </div>

            <div className="stats-grid">

                <div className="stat-card">

                    <h3>{feedbacks.length}</h3>

                    <p>Total Feedback</p>

                </div>

                <div className="stat-card">

                    <h3>⭐ {averageRating}</h3>

                    <p>Average Rating</p>

                </div>

            </div>

            <div className="toolbar">

                <input

                    type="text"

                    placeholder="Search User / Comments"

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                />

            </div>

            <div className="table-container">

                <table>

                    <thead>

                    <tr>

                        <th>User</th>
                        <th>Rating</th>
                        <th>Comments</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filteredFeedbacks.length === 0 ?

                            (

                                <tr>

                                    <td colSpan="3" align="center">

                                        No Feedback Found

                                    </td>

                                </tr>

                            )

                            :

                            filteredFeedbacks.map(item => (

                                <tr key={item.id}>

                                    <td>{item.userName}</td>

                                    <td>{stars(item.rating)}</td>

                                    <td>{item.comments}</td>

                                </tr>

                            ))

                    }

                    </tbody>

                </table>

            </div>

        </AdminLayout>

    );

}

export default Feedback;
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserLayout from "../../layouts/UserLayout";
import ComplaintForm from "../../components/ComplaintForm";

import {
    createComplaint,
    getUserComplaints
} from "../../services/complaintService";

import "../../styles/complaint.css";

function Complaints() {

    const [complaints, setComplaints] = useState([]);
    const [filteredComplaints, setFilteredComplaints] = useState([]);

    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        loadComplaints();

    }, []);

    useEffect(() => {

        filterComplaints();

    }, [search, complaints]);

    function loadComplaints() {

        getUserComplaints(userId)

            .then((res) => {

                setComplaints(res.data);

            })

            .catch(() => {

                toast.error("Unable to load complaints");

            });

    }

    function filterComplaints() {

        const filtered = complaints.filter((complaint) =>

            complaint.subject
                .toLowerCase()
                .includes(search.toLowerCase())

        );

        setFilteredComplaints(filtered);

    }

    function handleSubmit(data) {

        createComplaint(data)

            .then(() => {

                toast.success("Complaint submitted successfully.");

                setShowForm(false);

                loadComplaints();

            })

            .catch(() => {

                toast.error("Failed to submit complaint.");

            });

    }

    function getStatusClass(status) {

        switch (status) {

            case "PENDING":
                return "pending";

            case "RESOLVED":
                return "resolved";

            case "REJECTED":
                return "rejected";

            default:
                return "";

        }

    }

    return (

        <UserLayout>

            <div className="page-header">

                <h2>My Complaints</h2>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(true)}
                >
                    Raise Complaint
                </button>

            </div>

            <div className="toolbar">

                <input
                    type="text"
                    placeholder="Search by subject..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-container">

                <table>

                    <thead>

                    <tr>

                        <th>Subject</th>
                        <th>Description</th>
                        <th>Status</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filteredComplaints.length === 0 ?

                            (

                                <tr>

                                    <td
                                        colSpan="3"
                                        style={{ textAlign: "center" }}
                                    >

                                        No complaints found.

                                    </td>

                                </tr>

                            )

                            :

                            filteredComplaints.map((complaint) => (

                                <tr key={complaint.id}>

                                    <td>{complaint.subject}</td>

                                    <td>{complaint.description}</td>

                                    <td>

                                        <span
                                            className={`status-badge ${getStatusClass(complaint.status)}`}
                                        >

                                            {complaint.status}

                                        </span>

                                    </td>

                                </tr>

                            ))

                    }

                    </tbody>

                </table>

            </div>

            {

                showForm &&

                <ComplaintForm

                    onSubmit={handleSubmit}

                    onCancel={() => setShowForm(false)}

                />

            }

        </UserLayout>

    );

}

export default Complaints;
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllComplaints,
    resolveComplaint,
    rejectComplaint
} from "../../services/complaintService";

import "../../styles/complaint.css";

function Complaints() {

    const [complaints, setComplaints] = useState([]);
    const [filteredComplaints, setFilteredComplaints] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadComplaints();
    }, []);

    useEffect(() => {
        filterComplaints();
    }, [complaints, search]);

    function loadComplaints() {

        getAllComplaints()
            .then((res) => {
                setComplaints(res.data);
            })
            .catch(() => {
                toast.error("Unable to load complaints");
            });

    }

    function filterComplaints() {

        const data = complaints.filter(item =>

            item.userName.toLowerCase().includes(search.toLowerCase()) ||

            item.subject.toLowerCase().includes(search.toLowerCase()) ||

            item.description.toLowerCase().includes(search.toLowerCase())

        );

        setFilteredComplaints(data);

    }

    function resolve(id) {

        resolveComplaint(id)
            .then(() => {
                toast.success("Complaint resolved");
                loadComplaints();
            })
            .catch(() => {
                toast.error("Operation failed");
            });

    }

    function reject(id) {

        rejectComplaint(id)
            .then(() => {
                toast.success("Complaint rejected");
                loadComplaints();
            })
            .catch(() => {
                toast.error("Operation failed");
            });

    }

    return (

        <AdminLayout>

            <div className="page-header">

                <h2>Complaint Management</h2>

            </div>

            <div className="toolbar">

                <input
                    type="text"
                    placeholder="Search complaints..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-container">

                <table>

                    <thead>

                    <tr>

                        <th>User</th>
                        <th>Subject</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filteredComplaints.length === 0 ?

                            <tr>

                                <td colSpan="5" align="center">

                                    No Complaints Found

                                </td>

                            </tr>

                            :

                            filteredComplaints.map(item => (

                                <tr key={item.id}>

                                    <td>{item.userName}</td>

                                    <td>{item.subject}</td>

                                    <td>{item.description}</td>

                                    <td>

                                        <span className={`status ${item.status.toLowerCase()}`}>

                                            {item.status}

                                        </span>

                                    </td>

                                    <td>

                                        {

                                            item.status === "PENDING" &&

                                            <>

                                                <button
                                                    className="approve-btn"
                                                    onClick={() => resolve(item.id)}
                                                >
                                                    Resolve
                                                </button>

                                                <button
                                                    className="reject-btn"
                                                    onClick={() => reject(item.id)}
                                                >
                                                    Reject
                                                </button>

                                            </>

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

export default Complaints;
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllMaintenance,
    approveMaintenance,
    completeMaintenance,
    rejectMaintenance
} from "../../services/maintenanceService";

import "../../styles/maintenance.css";

function Maintenance() {

    const [requests, setRequests] = useState([]);
    const [filtered, setFiltered] = useState([]);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("ALL");

    useEffect(() => {

        loadRequests();

    }, []);

    useEffect(() => {

        filterData();

    }, [requests, search, status]);

    function loadRequests() {

        getAllMaintenance()

            .then((res) => {

                setRequests(res.data);

            })

            .catch(() => {

                toast.error("Unable to load requests");

            });

    }

    function filterData() {

        let data = [...requests];

        if (search !== "") {

            data = data.filter(r =>

                r.machineNumber.toLowerCase().includes(search.toLowerCase()) ||

                r.userName.toLowerCase().includes(search.toLowerCase())

            );

        }

        if (status !== "ALL") {

            data = data.filter(r => r.status === status);

        }

        setFiltered(data);

    }

    function approve(id) {

        approveMaintenance(id)

            .then(() => {

                toast.success("Request Approved");

                loadRequests();

            });

    }

    function complete(id) {

        completeMaintenance(id)

            .then(() => {

                toast.success("Maintenance Completed");

                loadRequests();

            });

    }

    function reject(id) {

        rejectMaintenance(id)

            .then(() => {

                toast.success("Request Rejected");

                loadRequests();

            });

    }

    function badge(status) {

        switch (status) {

            case "PENDING":
                return "pending";

            case "APPROVED":
                return "approved";

            case "COMPLETED":
                return "completed";

            case "REJECTED":
                return "rejected";

            default:
                return "";

        }

    }

    return (

        <AdminLayout>

            <div className="page-header">

                <h2>Maintenance Requests</h2>

            </div>

            <div className="toolbar">

                <input

                    placeholder="Search Machine/User"

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                />

                <select

                    value={status}

                    onChange={(e) => setStatus(e.target.value)}

                >

                    <option value="ALL">All</option>
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="REJECTED">Rejected</option>

                </select>

            </div>

            <div className="table-container">

                <table>

                    <thead>

                    <tr>

                        <th>Machine</th>
                        <th>User</th>
                        <th>Issue</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filtered.length === 0 ?

                            (

                                <tr>

                                    <td colSpan="5" align="center">

                                        No Requests Found

                                    </td>

                                </tr>

                            )

                            :

                            filtered.map(request => (

                                <tr key={request.id}>

                                    <td>{request.machineNumber}</td>

                                    <td>{request.userName}</td>

                                    <td>{request.issue}</td>

                                    <td>

                                        <span className={`status ${badge(request.status)}`}>

                                            {request.status}

                                        </span>

                                    </td>

                                    <td>

                                        {

                                            request.status === "PENDING" &&

                                            <>

                                                <button
                                                    className="approve-btn"
                                                    onClick={() => approve(request.id)}
                                                >
                                                    Approve
                                                </button>

                                                <button
                                                    className="reject-btn"
                                                    onClick={() => reject(request.id)}
                                                >
                                                    Reject
                                                </button>

                                            </>

                                        }

                                        {

                                            request.status === "APPROVED" &&

                                            <button
                                                className="complete-btn"
                                                onClick={() => complete(request.id)}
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

export default Maintenance;
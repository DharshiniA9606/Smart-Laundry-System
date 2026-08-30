import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserLayout from "../../layouts/UserLayout";
import MaintenanceForm from "../../components/MaintenanceForm";

import { getMachines } from "../../services/machineService";

import {
    createMaintenance,
    getUserMaintenance
} from "../../services/maintenanceService";

import "../../styles/maintenance.css";

function Maintenance() {

    const [machines, setMachines] = useState([]);
    const [requests, setRequests] = useState([]);

    const [filteredRequests, setFilteredRequests] = useState([]);

    const [selectedMachine, setSelectedMachine] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [search, setSearch] = useState("");

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        loadMachines();
        loadRequests();

    }, []);

    useEffect(() => {

        filterRequests();

    }, [search, requests]);

    function loadMachines() {

        getMachines()

                .then((res)=>{

                    const activeMachines = res.data.filter(machine=>machine.active);

                    setMachines(activeMachines);

                })

                .catch(()=>{

                    toast.error("Unable to load machines");

                });

    }

    function loadRequests(){

        getUserMaintenance(userId)

                .then((res)=>{

                    setRequests(res.data);

                })

                .catch(()=>{

                    toast.error("Unable to load maintenance requests");

                });

    }

    function filterRequests(){

        const data = requests.filter(request=>

                request.machineNumber.toLowerCase().includes(search.toLowerCase()) ||

                request.issue.toLowerCase().includes(search.toLowerCase())

        );

        setFilteredRequests(data);

    }

    function openForm(machine){

        setSelectedMachine(machine);

        setShowForm(true);

    }

    function handleSubmit(data){

        createMaintenance(data)

                .then(()=>{

                    toast.success("Maintenance request submitted");

                    setShowForm(false);

                    loadRequests();

                })

                .catch(()=>{

                    toast.error("Unable to submit request");

                });

    }

    function badge(status){

        switch(status){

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

    return(

        <UserLayout>

            <div className="page-header">

                <h2>Maintenance</h2>

            </div>

            <h3>Available Machines</h3>

            <div className="machine-grid">

                {

                    machines.map(machine=>(

                        <div
                            className="machine-card"
                            key={machine.id}
                        >

                            <h3>{machine.machineNumber}</h3>

                            <p><strong>Location:</strong> {machine.location}</p>

                            <p><strong>Capacity:</strong> {machine.capacity} Kg</p>

                            <p><strong>Status:</strong> {machine.status}</p>

                            <button

                                onClick={()=>openForm(machine)}

                            >

                                Raise Maintenance

                            </button>

                        </div>

                    ))

                }

            </div>

            <div className="page-header">

                <h3>My Maintenance Requests</h3>

            </div>

            <input

                    className="search-box"

                    placeholder="Search Machine / Issue"

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

            />

            <div className="table-container">

                <table>

                    <thead>

                    <tr>

                        <th>Machine</th>
                        <th>Issue</th>
                        <th>Status</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filteredRequests.length===0 ?

                        (

                            <tr>

                                <td colSpan="3" align="center">

                                    No Requests Found

                                </td>

                            </tr>

                        )

                        :

                        filteredRequests.map(request=>(

                            <tr key={request.id}>

                                <td>{request.machineNumber}</td>

                                <td>{request.issue}</td>

                                <td>

                                    <span className={`status ${badge(request.status)}`}>

                                        {request.status}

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

                <MaintenanceForm

                        machine={selectedMachine}

                        onSubmit={handleSubmit}

                        onCancel={()=>setShowForm(false)}

                />

            }

        </UserLayout>

    );

}

export default Maintenance;
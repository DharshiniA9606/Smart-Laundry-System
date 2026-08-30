import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";
import MachineForm from "../../components/MachineForm";
import ConfirmDialog from "../../components/ConfirmDialog";

import {
    getMachines,
    addMachine,
    updateMachine,
    deleteMachine
} from "../../services/machineService";

import "../../styles/machine.css";

function Machines() {

    const [machines, setMachines] = useState([]);
    const [filteredMachines, setFilteredMachines] = useState([]);

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [selectedMachine, setSelectedMachine] = useState(null);

    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        loadMachines();
    }, []);

    useEffect(() => {

        const filtered = machines.filter(machine =>
            machine.machineNumber
                .toLowerCase()
                .includes(search.toLowerCase())
        );

        setFilteredMachines(filtered);

    }, [search, machines]);

    function loadMachines() {

        getMachines()
            .then((res) => {

                setMachines(res.data);
                setFilteredMachines(res.data);

            })
            .catch(() => {

                toast.error("Failed to load machines");

            });

    }

    function handleAdd() {

        setSelectedMachine(null);
        setShowForm(true);

    }

    function handleEdit(machine) {

        setSelectedMachine(machine);
        setShowForm(true);

    }

    function handleSave(machine) {

        if (selectedMachine) {

            updateMachine(selectedMachine.id, machine)

                .then(() => {

                    toast.success("Machine Updated");

                    setShowForm(false);

                    loadMachines();

                })

                .catch(() => {

                    toast.error("Update Failed");

                });

        } else {

            addMachine(machine)

                .then(() => {

                    toast.success("Machine Added");

                    setShowForm(false);

                    loadMachines();

                })

                .catch(() => {

                    toast.error("Add Failed");

                });

        }

    }

    function handleDelete(id) {

        setDeleteId(id);
        setShowDeleteDialog(true);

    }

    function confirmDelete() {

        deleteMachine(deleteId)

            .then(() => {

                toast.success("Machine Deleted");

                setShowDeleteDialog(false);

                loadMachines();

            })

            .catch(() => {

                toast.error("Delete Failed");

            });

    }

    return (

        <AdminLayout>

            <div className="page-header">

                <h2>Machine Management</h2>

                <button
                    className="add-btn"
                    onClick={handleAdd}
                >
                    + Add Machine
                </button>

            </div>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search Machine Number..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-container">

                <table>

                    <thead>

                        <tr>

                            <th>Machine No</th>
                            <th>Location</th>
                            <th>Capacity</th>
                            <th>Status</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredMachines.map(machine => (

                                <tr key={machine.id}>

                                    <td>{machine.machineNumber}</td>

                                    <td>{machine.location}</td>

                                    <td>{machine.capacity} Kg</td>

                                    <td>

                                        <span
                                            className={`status ${machine.status.toLowerCase()}`}
                                        >

                                            {machine.status}

                                        </span>

                                    </td>

                                    <td className="actions">

                                        <button
                                            onClick={() => handleEdit(machine)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(machine.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {

                showForm &&

                <MachineForm
                    machine={selectedMachine}
                    onSubmit={handleSave}
                    onCancel={() => setShowForm(false)}
                />

            }

            {

                showDeleteDialog &&

                <ConfirmDialog
                    message="Are you sure you want to delete this machine?"
                    onConfirm={confirmDelete}
                    onCancel={() => setShowDeleteDialog(false)}
                />

            }

        </AdminLayout>

    );

}

export default Machines;
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserLayout from "../../layouts/UserLayout";
import BookingForm from "../../components/BookingForm";

import {
    getMachines,
    bookMachine
} from "../../services/machineService";

import "../../styles/machine.css";

function Machines() {

    const [machines, setMachines] = useState([]);

    const [selectedMachine, setSelectedMachine] = useState(null);

    useEffect(() => {

        loadMachines();

    }, []);

    function loadMachines() {

        getMachines()

            .then((res) => {

                setMachines(res.data);

            })

            .catch(() => {

                toast.error("Failed to load machines");

            });

    }

    function confirmBooking(booking) {

        bookMachine(booking)

            .then(() => {

                toast.success("Machine Booked Successfully");

                setSelectedMachine(null);

                loadMachines();

            })

            .catch(() => {

                toast.error("Booking Failed");

            });

    }

    return (

        <UserLayout>

            <h2>Available Machines</h2>

            <div className="table-container">

                <table>

                    <thead>

                        <tr>

                            <th>Machine</th>
                            <th>Location</th>
                            <th>Capacity</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            machines.map(machine => (

                                <tr key={machine.id}>

                                    <td>{machine.machineNumber}</td>

                                    <td>{machine.location}</td>

                                    <td>{machine.capacity} Kg</td>

                                    <td>

                                        <span className={`status ${machine.status.toLowerCase()}`}>

                                            {machine.status}

                                        </span>

                                    </td>

                                    <td>

                                        <button

                                            disabled={machine.status !== "AVAILABLE"}

                                            onClick={() => setSelectedMachine(machine)}

                                        >

                                            Book

                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {

                selectedMachine &&

                <BookingForm

                    machine={selectedMachine}

                    onSubmit={confirmBooking}

                    onCancel={() => setSelectedMachine(null)}

                />

            }

        </UserLayout>

    );

}

export default Machines;
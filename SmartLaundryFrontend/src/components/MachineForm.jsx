import { useState, useEffect } from "react";

function MachineForm({ machine, onSubmit, onCancel }) {

    const [form, setForm] = useState({
        machineNumber: "",
        location: "",
        capacity: ""
    });

    useEffect(() => {

        if (machine) {

            setForm(machine);

        }

    }, [machine]);

    function handleChange(e) {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }

    function submit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>

                    {machine ? "Edit Machine" : "Add Machine"}

                </h2>

                <form onSubmit={submit}>

                    <input
                        name="machineNumber"
                        placeholder="Machine Number"
                        value={form.machineNumber}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="location"
                        placeholder="Location"
                        value={form.location}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="capacity"
                        placeholder="Capacity"
                        value={form.capacity}
                        onChange={handleChange}
                        required
                    />

                    <div className="button-group">

                        <button>

                            Save

                        </button>

                        <button
                            type="button"
                            onClick={onCancel}
                        >

                            Cancel

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default MachineForm;
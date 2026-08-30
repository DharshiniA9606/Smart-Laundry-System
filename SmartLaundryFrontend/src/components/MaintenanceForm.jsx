import { useState } from "react";

function MaintenanceForm({ machine, onSubmit, onCancel }) {

    const [issue, setIssue] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit({
            machineId: machine.id,
            userId: Number(localStorage.getItem("userId")),
            issue: issue
        });

    }

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>Maintenance Request</h2>

                <h3>{machine.machineNumber}</h3>

                <textarea
                    rows="5"
                    placeholder="Describe the issue..."
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    required
                />

                <div className="button-group">

                    <button onClick={handleSubmit}>
                        Submit
                    </button>

                    <button
                        type="button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>

    );

}

export default MaintenanceForm;
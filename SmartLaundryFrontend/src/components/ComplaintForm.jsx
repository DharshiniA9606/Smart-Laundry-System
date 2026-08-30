import { useState } from "react";
import "../styles/complaint.css";

function ComplaintForm({ onSubmit, onCancel }) {

    const [subject, setSubject] = useState("");
    const [description, setDescription] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        if (!subject.trim() || !description.trim()) {
            alert("Please fill all fields.");
            return;
        }

        onSubmit({
            userId: Number(localStorage.getItem("userId")),
            subject: subject.trim(),
            description: description.trim()
        });

        setSubject("");
        setDescription("");
    }

    return (

        <div className="modal-overlay">

            <div className="modal-content">

                <h2>Raise Complaint</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Subject</label>

                        <input
                            type="text"
                            placeholder="Enter complaint subject"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>Description</label>

                        <textarea
                            rows="5"
                            placeholder="Describe your complaint..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />

                    </div>

                    <div className="button-group">

                        <button
                            type="submit"
                            className="primary-btn"
                        >
                            Submit
                        </button>

                        <button
                            type="button"
                            className="secondary-btn"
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

export default ComplaintForm;
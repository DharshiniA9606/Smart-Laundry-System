import { useState } from "react";

function BookingForm({ machine, onSubmit, onCancel }) {

    const [booking, setBooking] = useState({
        bookingDate: "",
        startTime: "",
        endTime: ""
    });

    function handleChange(e) {
        setBooking({
            ...booking,
            [e.target.name]: e.target.value
        });
    }

    function submit(e) {

        e.preventDefault();

        onSubmit({
            ...booking,
            machineId: machine.id,
            userId: Number(localStorage.getItem("userId"))
        });

    }

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>Book Machine</h2>

                <p><strong>{machine.machineNumber}</strong></p>

                <form onSubmit={submit}>

                    <input
                        type="date"
                        name="bookingDate"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="time"
                        name="startTime"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="time"
                        name="endTime"
                        onChange={handleChange}
                        required
                    />

                    <div className="button-group">

                        <button>
                            Confirm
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

export default BookingForm;
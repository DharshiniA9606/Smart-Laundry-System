import { useState } from "react";
import "../styles/feedback.css";

function FeedbackForm({ onSubmit, onCancel }) {

    const [rating, setRating] = useState(5);
    const [comments, setComments] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        if (comments.trim() === "") {
            alert("Please enter your feedback.");
            return;
        }

        onSubmit({
            userId: Number(localStorage.getItem("userId")),
            rating,
            comments
        });

        setComments("");
        setRating(5);
    }

    return (

        <div className="modal-overlay">

            <div className="modal-content">

                <h2>Share Your Feedback</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Rating</label>

                        <select
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                        >
                            <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                            <option value={4}>⭐⭐⭐⭐ Very Good</option>
                            <option value={3}>⭐⭐⭐ Good</option>
                            <option value={2}>⭐⭐ Fair</option>
                            <option value={1}>⭐ Poor</option>
                        </select>

                    </div>

                    <div className="form-group">

                        <label>Comments</label>

                        <textarea
                            rows="5"
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            placeholder="Share your experience..."
                        />

                    </div>

                    <div className="button-group">

                        <button
                            className="primary-btn"
                            type="submit"
                        >
                            Submit
                        </button>

                        <button
                            className="secondary-btn"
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

export default FeedbackForm;
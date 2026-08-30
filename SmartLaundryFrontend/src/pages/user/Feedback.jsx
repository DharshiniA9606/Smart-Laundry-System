import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserLayout from "../../layouts/UserLayout";
import FeedbackForm from "../../components/FeedbackForm";

import {
    addFeedback,
    getUserFeedback
} from "../../services/feedbackService";

import "../../styles/feedback.css";

function Feedback() {

    const [feedbacks, setFeedbacks] = useState([]);
    const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);

    const [showForm, setShowForm] = useState(false);

    const [search, setSearch] = useState("");

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        loadFeedback();

    }, []);

    useEffect(() => {

        filterFeedback();

    }, [feedbacks, search]);

    function loadFeedback() {

        getUserFeedback(userId)

                .then((res)=>{

                    setFeedbacks(res.data);

                })

                .catch(()=>{

                    toast.error("Unable to load feedback");

                });

    }

    function filterFeedback(){

        const data = feedbacks.filter(item=>

                item.comments
                    .toLowerCase()
                    .includes(search.toLowerCase())

        );

        setFilteredFeedbacks(data);

    }

    function submitFeedback(data){

        addFeedback(data)

                .then(()=>{

                    toast.success("Feedback submitted successfully.");

                    setShowForm(false);

                    loadFeedback();

                })

                .catch(()=>{

                    toast.error("Unable to submit feedback");

                });

    }

    function stars(rating){

        return "⭐".repeat(rating);

    }

    return(

        <UserLayout>

            <div className="page-header">

                <h2>My Feedback</h2>

                <button

                    className="primary-btn"

                    onClick={()=>setShowForm(true)}

                >

                    Give Feedback

                </button>

            </div>

            <div className="toolbar">

                <input

                    placeholder="Search feedback..."

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                />

            </div>

            <div className="feedback-grid">

                {

                    filteredFeedbacks.length===0 ?

                    (

                        <div className="empty-card">

                            No Feedback Found

                        </div>

                    )

                    :

                    filteredFeedbacks.map(item=>(

                        <div

                            className="feedback-card"

                            key={item.id}

                        >

                            <h3>

                                {stars(item.rating)}

                            </h3>

                            <p>

                                {item.comments}

                            </p>

                        </div>

                    ))

                }

            </div>

            {

                showForm &&

                <FeedbackForm

                        onSubmit={submitFeedback}

                        onCancel={()=>setShowForm(false)}

                />

            }

        </UserLayout>

    );

}

export default Feedback;
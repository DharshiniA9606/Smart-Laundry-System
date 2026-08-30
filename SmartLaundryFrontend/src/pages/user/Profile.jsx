import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa";

import UserLayout from "../../layouts/UserLayout";
import { getUser, updateUser } from "../../services/userService";

import "../../styles/profile.css";

function Profile() {

    const userId = localStorage.getItem("userId");

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        role: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    function loadProfile() {

        getUser(userId)
            .then((res) => {
                setProfile(res.data);
            })
            .catch(() => {
                toast.error("Unable to load profile");
            });

    }

    function handleChange(e) {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

    }

    function saveProfile(e) {

        e.preventDefault();

        updateUser(userId, profile)
            .then(() => {
                toast.success("Profile updated successfully");
                loadProfile();
            })
            .catch(() => {
                toast.error("Unable to update profile");
            });

    }

    return (

        <UserLayout>

            <div className="profile-card">

                <div className="profile-avatar">

                    <FaUserCircle size={120} />

                </div>

                <h2>{profile.name}</h2>

                <p>{profile.role}</p>

                <form onSubmit={saveProfile}>

                    <div className="profile-group">

                        <label>Name</label>

                        <input
                            name="name"
                            value={profile.name}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="profile-group">

                        <label>Email</label>

                        <input
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="profile-group">

                        <label>Phone</label>

                        <input
                            name="phone"
                            value={profile.phone}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        className="primary-btn"
                        type="submit"
                    >
                        Save Changes
                    </button>

                </form>

            </div>

        </UserLayout>

    );

}

export default Profile;
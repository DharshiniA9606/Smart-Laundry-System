import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";
import { getUsers, deleteUser } from "../../services/userService";

import "../../styles/users.css";

function Users() {

    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadUsers();

    }, []);

    useEffect(() => {

        filterUsers();

    }, [users, search]);

    function loadUsers() {

        getUsers()

            .then((res) => {

                setUsers(res.data);

            })

            .catch(() => {

                toast.error("Unable to load users");

            });

    }

    function filterUsers() {

        const data = users.filter(user =>

            user.name.toLowerCase().includes(search.toLowerCase()) ||

            user.email.toLowerCase().includes(search.toLowerCase())

        );

        setFilteredUsers(data);

    }

    function removeUser(id) {

        if (!window.confirm("Deactivate this user?")) {

            return;

        }

        deleteUser(id)

            .then(() => {

                toast.success("User deactivated successfully");

                loadUsers();

            })

            .catch(() => {

                toast.error("Unable to deactivate user");

            });

    }

    return (

        <AdminLayout>

            <div className="page-header">

                <h2>User Management</h2>

            </div>

            <div className="toolbar">

                <input
                    type="text"
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-container">

                <table>

                    <thead>

                    <tr>

                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filteredUsers.length === 0 ?

                            (

                                <tr>

                                    <td colSpan="6" align="center">

                                        No Users Found

                                    </td>

                                </tr>

                            )

                            :

                            filteredUsers.map(user => (

                                <tr key={user.id}>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>{user.phone}</td>

                                    <td>{user.role}</td>

                                    <td>

                                        <span
                                            className={
                                                user.active
                                                    ? "status completed"
                                                    : "status rejected"
                                            }
                                        >
                                            {user.active ? "Active" : "Inactive"}
                                        </span>

                                    </td>

                                    <td>

                                        {user.active && (

                                            <button
                                                className="reject-btn"
                                                onClick={() => removeUser(user.id)}
                                            >
                                                Deactivate
                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))

                    }

                    </tbody>

                </table>

            </div>

        </AdminLayout>

    );

}

export default Users;
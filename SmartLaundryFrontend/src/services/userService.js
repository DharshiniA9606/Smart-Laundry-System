import api from "./api";

export const getUsers = () => {
    return api.get("/api/users");
};

export const getUser = (id) => {
    return api.get(`/api/users/${id}`);
};

export const deleteUser = (id) => {
    return api.delete(`/api/users/${id}`);
};


export const updateUser = (id, user) => {
    return api.put(`/api/users/${id}`, user);
};
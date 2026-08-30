import api from "./api";

export const createComplaint = (data) =>
    api.post("/api/complaints", data);

export const getUserComplaints = (userId) =>
    api.get(`/api/complaints/user/${userId}`);

export const getAllComplaints = () =>
    api.get("/api/complaints");

export const resolveComplaint = (id) =>
    api.put(`/api/complaints/${id}/resolve`);

export const rejectComplaint = (id) =>
    api.put(`/api/complaints/${id}/reject`);
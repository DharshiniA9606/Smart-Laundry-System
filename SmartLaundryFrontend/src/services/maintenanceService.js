import api from "./api";

export const createMaintenance = (data) =>
    api.post("/api/maintenance", data);

export const getUserMaintenance = (userId) =>
    api.get(`/api/maintenance/user/${userId}`);

export const getAllMaintenance = () =>
    api.get("/api/maintenance");

export const approveMaintenance = (id) =>
    api.put(`/api/maintenance/${id}/approve`);

export const completeMaintenance = (id) =>
    api.put(`/api/maintenance/${id}/complete`);

export const rejectMaintenance = (id) =>
    api.put(`/api/maintenance/${id}/reject`);
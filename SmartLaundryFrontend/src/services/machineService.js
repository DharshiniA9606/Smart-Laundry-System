import api from "./api";

export const getMachines = () => {
    return api.get("/api/machines");
};

export const getMachineById = (id) => {
    return api.get(`/api/machines/${id}`);
};

export const addMachine = (machine) => {
    return api.post("/api/machines", machine);
};

export const updateMachine = (id, machine) => {
    return api.put(`/api/machines/${id}`, machine);
};

export const deleteMachine = (id) => {
    return api.delete(`/api/machines/${id}`);
};

export const bookMachine = (booking) => {
    return api.post("/api/bookings", booking);
};
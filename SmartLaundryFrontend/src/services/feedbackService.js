import api from "./api";

export const addFeedback = (data) => {
    return api.post("/api/feedback", data);
};

export const getUserFeedback = (userId) => {
    return api.get(`/api/feedback/user/${userId}`);
};

export const getAllFeedback = () => {
    return api.get("/api/feedback");
};
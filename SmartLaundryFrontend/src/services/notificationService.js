import api from "./api";

export const getAllNotifications = () => {
    return api.get("/api/notifications");
};

export const getUserNotifications = (userId) => {
    return api.get(`/api/notifications/user/${userId}`);
};

export const markAsRead = (id) => {
    return api.put(`/api/notifications/${id}/read`);
};

export const unreadCount = (userId) => {
    return api.get(`/api/notifications/user/${userId}/unread-count`);
};
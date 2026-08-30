import api from "./api";

export const getMyBookings = (userId) => {
    return api.get(`/api/bookings/user/${userId}`);
};

export const cancelBooking = (bookingId) => {
    return api.put(`/api/bookings/${bookingId}/cancel`);
};
export const getAllBookings = () => {
    return api.get("/api/bookings");
};

export const completeBooking = (id) => {
    return api.put(`/api/bookings/${id}/complete`);
};
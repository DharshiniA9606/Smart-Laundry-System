package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.BookingRequest;
import com.example.SmartLaundrySystem.dto.BookingResponse;

import java.util.List;

public interface BookingService {

    BookingResponse bookMachine(BookingRequest request);

    List<BookingResponse> getAllBookings();

    BookingResponse getBookingById(Long id);

    List<BookingResponse> getBookingsByUser(Long userId);

    void cancelBooking(Long id);

    void completeBooking(Long id);

}
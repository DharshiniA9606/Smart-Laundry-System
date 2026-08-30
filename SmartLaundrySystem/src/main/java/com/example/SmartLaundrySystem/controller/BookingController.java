package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.BookingRequest;
import com.example.SmartLaundrySystem.dto.BookingResponse;
import com.example.SmartLaundrySystem.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Book a machine
    @PostMapping
    public BookingResponse bookMachine(@RequestBody BookingRequest request) {

        return bookingService.bookMachine(request);

    }

    // Get all bookings (Admin)
    @GetMapping
    public List<BookingResponse> getAllBookings() {

        return bookingService.getAllBookings();

    }

    // Get booking by ID
    @GetMapping("/{id}")
    public BookingResponse getBookingById(@PathVariable Long id) {

        return bookingService.getBookingById(id);

    }

    // Get bookings of a specific user
    @GetMapping("/user/{userId}")
    public List<BookingResponse> getBookingsByUser(@PathVariable Long userId) {

        return bookingService.getBookingsByUser(userId);

    }

    // Cancel booking
    @PutMapping("/{id}/cancel")
    public String cancelBooking(@PathVariable Long id) {

        bookingService.cancelBooking(id);

        return "Booking cancelled successfully.";

    }

    // Complete booking
    @PutMapping("/{id}/complete")
    public String completeBooking(@PathVariable Long id) {

        bookingService.completeBooking(id);

        return "Booking completed successfully.";

    }

}
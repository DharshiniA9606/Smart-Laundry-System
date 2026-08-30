package com.example.SmartLaundrySystem.service.impl;

import com.example.SmartLaundrySystem.dto.BookingRequest;
import com.example.SmartLaundrySystem.dto.BookingResponse;
import com.example.SmartLaundrySystem.entity.Booking;
import com.example.SmartLaundrySystem.entity.Machine;
import com.example.SmartLaundrySystem.entity.Notification;
import com.example.SmartLaundrySystem.entity.User;
import com.example.SmartLaundrySystem.enums.BookingStatus;
import com.example.SmartLaundrySystem.enums.MachineStatus;
import com.example.SmartLaundrySystem.repository.BookingRepository;
import com.example.SmartLaundrySystem.repository.MachineRepository;
import com.example.SmartLaundrySystem.repository.NotificationRepository;
import com.example.SmartLaundrySystem.repository.UserRepository;
import com.example.SmartLaundrySystem.service.BookingService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final MachineRepository machineRepository;
    private final NotificationRepository notificationRepository;

    public BookingServiceImpl(BookingRepository bookingRepository,
                              UserRepository userRepository,
                              MachineRepository machineRepository,
                              NotificationRepository notificationRepository) {

        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.machineRepository = machineRepository;
        this.notificationRepository = notificationRepository;
    }

    @Override
    public BookingResponse bookMachine(BookingRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Machine machine = machineRepository.findById(request.getMachineId())
                .orElseThrow(() -> new RuntimeException("Machine not found"));

        if (!machine.isActive()) {
            throw new RuntimeException("Machine is inactive");
        }

        if (machine.getStatus() != MachineStatus.AVAILABLE) {
            throw new RuntimeException("Machine is not available");
        }

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setMachine(machine);
        booking.setBookingDate(request.getBookingDate());
        booking.setStartTime(request.getStartTime());
        booking.setEndTime(request.getEndTime());
        booking.setStatus(BookingStatus.CONFIRMED);

        Booking savedBooking = bookingRepository.save(booking);

        machine.setStatus(MachineStatus.IN_USE);
        machineRepository.save(machine);

        Notification notification = new Notification();

        notification.setUser(user);
        notification.setTitle("Booking Confirmed");
        notification.setMessage(
                "Machine "
                        + machine.getMachineNumber()
                        + " booked successfully."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(savedBooking);
    }

    @Override
    public List<BookingResponse> getAllBookings() {

        return bookingRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }

    @Override
    public BookingResponse getBookingById(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        return mapToResponse(booking);
    }

    @Override
    public List<BookingResponse> getBookingsByUser(Long userId) {

        return bookingRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }

    @Override
    public void cancelBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(BookingStatus.CANCELLED);

        bookingRepository.save(booking);

        Machine machine = booking.getMachine();

        machine.setStatus(MachineStatus.AVAILABLE);

        machineRepository.save(machine);

        Notification notification = new Notification();

        notification.setUser(booking.getUser());
        notification.setTitle("Booking Cancelled");
        notification.setMessage(
                "Booking for Machine "
                        + machine.getMachineNumber()
                        + " has been cancelled."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

    }

    @Override
    public void completeBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(BookingStatus.COMPLETED);

        bookingRepository.save(booking);

        Machine machine = booking.getMachine();

        machine.setStatus(MachineStatus.AVAILABLE);

        machineRepository.save(machine);

        Notification notification = new Notification();

        notification.setUser(booking.getUser());
        notification.setTitle("Laundry Completed");
        notification.setMessage(
                "Laundry completed for Machine "
                        + machine.getMachineNumber()
        );
        notification.setRead(false);

        notificationRepository.save(notification);

    }

    private BookingResponse mapToResponse(Booking booking) {

        BookingResponse response = new BookingResponse();

        response.setId(booking.getId());
        response.setUserName(booking.getUser().getName());
        response.setMachineNumber(booking.getMachine().getMachineNumber());
        response.setBookingDate(booking.getBookingDate());
        response.setStartTime(booking.getStartTime());
        response.setEndTime(booking.getEndTime());
        response.setStatus(booking.getStatus());

        return response;
    }

}
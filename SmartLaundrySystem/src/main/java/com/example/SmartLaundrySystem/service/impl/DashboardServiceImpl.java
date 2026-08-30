package com.example.SmartLaundrySystem.service.impl;

import com.example.SmartLaundrySystem.dto.DashboardResponse;
import com.example.SmartLaundrySystem.enums.BookingStatus;
import com.example.SmartLaundrySystem.enums.MachineStatus;
import com.example.SmartLaundrySystem.repository.BookingRepository;
import com.example.SmartLaundrySystem.repository.MachineRepository;
import com.example.SmartLaundrySystem.repository.UserRepository;
import com.example.SmartLaundrySystem.service.DashboardService;
import org.springframework.stereotype.Service;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final UserRepository userRepository;
    private final MachineRepository machineRepository;
    private final BookingRepository bookingRepository;

    public DashboardServiceImpl(UserRepository userRepository,
                                MachineRepository machineRepository,
                                BookingRepository bookingRepository) {

        this.userRepository = userRepository;
        this.machineRepository = machineRepository;
        this.bookingRepository = bookingRepository;
    }

    @Override
    public DashboardResponse getDashboard() {

        DashboardResponse response = new DashboardResponse();

        response.setTotalUsers(userRepository.countByActiveTrue());

        response.setTotalMachines(machineRepository.countByActiveTrue());

        response.setTotalBookings(bookingRepository.count());

        response.setAvailableMachines(
                machineRepository.countByStatus(MachineStatus.AVAILABLE));

        response.setInUseMachines(
                machineRepository.countByStatus(MachineStatus.IN_USE));

        response.setCompletedBookings(
                bookingRepository.countByStatus(BookingStatus.COMPLETED));

        response.setCancelledBookings(
                bookingRepository.countByStatus(BookingStatus.CANCELLED));

        response.setMostUsedMachine(
                bookingRepository.findMostUsedMachine());

        response.setLeastUsedMachine(
                bookingRepository.findLeastUsedMachine());

        return response;
    }
}
package com.example.SmartLaundrySystem.service.impl;

import com.example.SmartLaundrySystem.dto.MaintenanceRequestDto;
import com.example.SmartLaundrySystem.dto.MaintenanceResponse;
import com.example.SmartLaundrySystem.entity.Machine;
import com.example.SmartLaundrySystem.entity.MaintenanceRequest;
import com.example.SmartLaundrySystem.entity.Notification;
import com.example.SmartLaundrySystem.entity.User;
import com.example.SmartLaundrySystem.enums.MachineStatus;
import com.example.SmartLaundrySystem.enums.MaintenanceStatus;
import com.example.SmartLaundrySystem.repository.MachineRepository;
import com.example.SmartLaundrySystem.repository.MaintenanceRepository;
import com.example.SmartLaundrySystem.repository.NotificationRepository;
import com.example.SmartLaundrySystem.repository.UserRepository;
import com.example.SmartLaundrySystem.service.MaintenanceService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MaintenanceServiceImpl implements MaintenanceService {

    private final MaintenanceRepository maintenanceRepository;
    private final MachineRepository machineRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public MaintenanceServiceImpl(MaintenanceRepository maintenanceRepository,
                                  MachineRepository machineRepository,
                                  UserRepository userRepository,
                                  NotificationRepository notificationRepository) {
        this.maintenanceRepository = maintenanceRepository;
        this.machineRepository = machineRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    @Override
    public MaintenanceResponse createRequest(MaintenanceRequestDto request) {

        Machine machine = machineRepository.findById(request.getMachineId())
                .orElseThrow(() -> new RuntimeException("Machine not found"));

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        MaintenanceRequest maintenance = new MaintenanceRequest();

        maintenance.setMachine(machine);
        maintenance.setUser(user);
        maintenance.setIssue(request.getIssue());
        maintenance.setStatus(MaintenanceStatus.PENDING);

        MaintenanceRequest saved = maintenanceRepository.save(maintenance);

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setTitle("Maintenance Request Submitted");
        notification.setMessage("Your maintenance request has been submitted.");
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(saved);
    }

    @Override
    public List<MaintenanceResponse> getAllRequests() {
        return maintenanceRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<MaintenanceResponse> getUserRequests(Long userId) {
        return maintenanceRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public MaintenanceResponse approveRequest(Long id) {

        MaintenanceRequest request = maintenanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(MaintenanceStatus.APPROVED);

        Machine machine = request.getMachine();
        machine.setStatus(MachineStatus.UNDER_MAINTENANCE);

        machineRepository.save(machine);

        MaintenanceRequest updatedRequest = maintenanceRepository.save(request);

        Notification notification = new Notification();
        notification.setUser(request.getUser());
        notification.setTitle("Maintenance Request Approved");
        notification.setMessage(
                "Your maintenance request for Machine "
                        + machine.getMachineNumber()
                        + " has been approved."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(updatedRequest);
    }

    @Override
    public MaintenanceResponse completeRequest(Long id) {

        MaintenanceRequest request = maintenanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(MaintenanceStatus.COMPLETED);

        Machine machine = request.getMachine();
        machine.setStatus(MachineStatus.AVAILABLE);

        machineRepository.save(machine);

        MaintenanceRequest updatedRequest = maintenanceRepository.save(request);

        Notification notification = new Notification();
        notification.setUser(request.getUser());
        notification.setTitle("Maintenance Completed");
        notification.setMessage(
                "Maintenance has been completed for Machine "
                        + machine.getMachineNumber()
                        + ". It is now available for booking."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(updatedRequest);
    }

    @Override
    public MaintenanceResponse rejectRequest(Long id) {

        MaintenanceRequest request = maintenanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(MaintenanceStatus.REJECTED);

        MaintenanceRequest updatedRequest = maintenanceRepository.save(request);

        Notification notification = new Notification();
        notification.setUser(request.getUser());
        notification.setTitle("Maintenance Request Rejected");
        notification.setMessage(
                "Your maintenance request for Machine "
                        + request.getMachine().getMachineNumber()
                        + " has been rejected."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(updatedRequest);
    }

    private MaintenanceResponse mapToResponse(MaintenanceRequest request) {

        MaintenanceResponse response = new MaintenanceResponse();

        response.setId(request.getId());
        response.setMachineNumber(request.getMachine().getMachineNumber());
        response.setUserName(request.getUser().getName());
        response.setIssue(request.getIssue());
        response.setStatus(request.getStatus());

        return response;
    }
}
package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.MaintenanceRequestDto;
import com.example.SmartLaundrySystem.dto.MaintenanceResponse;
import com.example.SmartLaundrySystem.service.MaintenanceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@CrossOrigin(origins = "*")
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    public MaintenanceController(MaintenanceService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @PostMapping
    public MaintenanceResponse createRequest(
            @RequestBody MaintenanceRequestDto request) {

        return maintenanceService.createRequest(request);
    }

    @GetMapping
    public List<MaintenanceResponse> getAllRequests() {

        return maintenanceService.getAllRequests();
    }

    @GetMapping("/user/{userId}")
    public List<MaintenanceResponse> getUserRequests(
            @PathVariable Long userId) {

        return maintenanceService.getUserRequests(userId);
    }

    @PutMapping("/{id}/approve")
    public MaintenanceResponse approveRequest(@PathVariable Long id) {

        return maintenanceService.approveRequest(id);
    }

    @PutMapping("/{id}/complete")
    public MaintenanceResponse completeRequest(@PathVariable Long id) {

        return maintenanceService.completeRequest(id);
    }

    @PutMapping("/{id}/reject")
    public MaintenanceResponse rejectRequest(@PathVariable Long id) {

        return maintenanceService.rejectRequest(id);
    }
}
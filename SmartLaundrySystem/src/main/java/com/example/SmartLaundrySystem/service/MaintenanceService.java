package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.MaintenanceRequestDto;
import com.example.SmartLaundrySystem.dto.MaintenanceResponse;

import java.util.List;

public interface MaintenanceService {

    MaintenanceResponse createRequest(MaintenanceRequestDto request);

    List<MaintenanceResponse> getAllRequests();

    List<MaintenanceResponse> getUserRequests(Long userId);

    MaintenanceResponse approveRequest(Long id);

    MaintenanceResponse completeRequest(Long id);

    MaintenanceResponse rejectRequest(Long id);

}
package com.example.SmartLaundrySystem.repository;

import com.example.SmartLaundrySystem.entity.MaintenanceRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MaintenanceRepository
        extends JpaRepository<MaintenanceRequest, Long> {

    List<MaintenanceRequest> findByUserId(Long userId);

    List<MaintenanceRequest> findByMachineId(Long machineId);

}
package com.example.SmartLaundrySystem.dto;

import com.example.SmartLaundrySystem.enums.MaintenanceStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class MaintenanceResponse {

    private Long id;

    private String machineNumber;

    private String userName;

    private String issue;

    private MaintenanceStatus status;

    private Long machineId;
    private Long userId;
    private LocalDateTime createdAt;

}
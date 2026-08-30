package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class MaintenanceRequestDto {

    private Long machineId;

    private Long userId;

    private String issue;

}
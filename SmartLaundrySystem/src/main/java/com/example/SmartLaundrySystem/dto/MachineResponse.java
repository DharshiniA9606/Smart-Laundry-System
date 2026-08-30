package com.example.SmartLaundrySystem.dto;

import com.example.SmartLaundrySystem.enums.MachineStatus;
import lombok.Data;

@Data
public class MachineResponse {

    private Long id;

    private String machineNumber;

    private String location;

    private double capacity;

    private MachineStatus status;

    private boolean active;
}


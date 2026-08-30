package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class MachineRequest {

    private String machineNumber;

    private String location;

    private double capacity;
}
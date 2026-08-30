package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class DashboardResponse {

    private long totalUsers;

    private long totalMachines;

    private long totalBookings;

    private long availableMachines;

    private long inUseMachines;

    private long completedBookings;

    private long cancelledBookings;

    private String mostUsedMachine;

    private String leastUsedMachine;

}
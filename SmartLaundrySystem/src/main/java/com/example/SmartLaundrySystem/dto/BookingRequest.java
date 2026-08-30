package com.example.SmartLaundrySystem.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class BookingRequest {

    private Long userId;

    private Long machineId;

    private LocalDate bookingDate;

    private LocalTime startTime;

    private LocalTime endTime;

}
package com.example.SmartLaundrySystem.dto;

import com.example.SmartLaundrySystem.enums.BookingStatus;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class BookingResponse {

    private Long id;

    private String userName;

    private String machineNumber;

    private LocalDate bookingDate;

    private LocalTime startTime;

    private LocalTime endTime;

    private BookingStatus status;

}
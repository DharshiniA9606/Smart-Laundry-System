package com.example.SmartLaundrySystem.dto;

import com.example.SmartLaundrySystem.enums.ComplaintStatus;
import lombok.Data;

@Data
public class ComplaintResponse {

    private Long id;

    private String userName;

    private String subject;

    private String description;

    private ComplaintStatus status;

}
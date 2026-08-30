package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class ComplaintRequest {

    private Long userId;

    private String subject;

    private String description;

}
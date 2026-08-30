package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class NotificationResponse {

    private Long id;

    private String title;

    private String message;

    private boolean read;

}
package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class FeedbackRequest {

    private Long userId;

    private int rating;

    private String comments;

}
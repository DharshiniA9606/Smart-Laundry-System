package com.example.SmartLaundrySystem.dto;

import lombok.Data;

@Data
public class FeedbackResponse {

    private Long id;

    private String userName;

    private int rating;

    private String comments;

}
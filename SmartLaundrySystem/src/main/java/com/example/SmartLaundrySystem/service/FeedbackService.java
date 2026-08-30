package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.FeedbackRequest;
import com.example.SmartLaundrySystem.dto.FeedbackResponse;

import java.util.List;

public interface FeedbackService {

    FeedbackResponse addFeedback(FeedbackRequest request);

    List<FeedbackResponse> getAllFeedback();

    List<FeedbackResponse> getUserFeedback(Long userId);

}
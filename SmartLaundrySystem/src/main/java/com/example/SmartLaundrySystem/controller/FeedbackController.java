package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.FeedbackRequest;
import com.example.SmartLaundrySystem.dto.FeedbackResponse;
import com.example.SmartLaundrySystem.service.FeedbackService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping
    public FeedbackResponse addFeedback(@RequestBody FeedbackRequest request) {
        return feedbackService.addFeedback(request);
    }

    @GetMapping
    public List<FeedbackResponse> getAllFeedback() {
        return feedbackService.getAllFeedback();
    }

    @GetMapping("/user/{userId}")
    public List<FeedbackResponse> getUserFeedback(@PathVariable Long userId) {
        return feedbackService.getUserFeedback(userId);
    }
}
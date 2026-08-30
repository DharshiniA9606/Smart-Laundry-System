package com.example.SmartLaundrySystem.service.impl;

import com.example.SmartLaundrySystem.dto.FeedbackRequest;
import com.example.SmartLaundrySystem.dto.FeedbackResponse;
import com.example.SmartLaundrySystem.entity.Feedback;
import com.example.SmartLaundrySystem.entity.Notification;
import com.example.SmartLaundrySystem.entity.User;
import com.example.SmartLaundrySystem.repository.FeedbackRepository;
import com.example.SmartLaundrySystem.repository.NotificationRepository;
import com.example.SmartLaundrySystem.repository.UserRepository;
import com.example.SmartLaundrySystem.service.FeedbackService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public FeedbackServiceImpl(FeedbackRepository feedbackRepository,
                               UserRepository userRepository,
                               NotificationRepository notificationRepository) {
        this.feedbackRepository = feedbackRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    @Override
    public FeedbackResponse addFeedback(FeedbackRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Feedback feedback = new Feedback();

        feedback.setUser(user);
        feedback.setRating(request.getRating());
        feedback.setComments(request.getComments());

        Feedback saved = feedbackRepository.save(feedback);

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setTitle("Feedback Submitted");
        notification.setMessage("Thank you for your feedback.");
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(saved);
    }

    @Override
    public List<FeedbackResponse> getAllFeedback() {
        return feedbackRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<FeedbackResponse> getUserFeedback(Long userId) {
        return feedbackRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private FeedbackResponse mapToResponse(Feedback feedback) {

        FeedbackResponse response = new FeedbackResponse();

        response.setId(feedback.getId());
        response.setUserName(feedback.getUser().getName());
        response.setRating(feedback.getRating());
        response.setComments(feedback.getComments());

        return response;
    }
}
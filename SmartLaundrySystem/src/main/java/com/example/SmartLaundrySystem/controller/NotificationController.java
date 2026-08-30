package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.NotificationResponse;
import com.example.SmartLaundrySystem.service.NotificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping("/user/{userId}")
    public List<NotificationResponse> getNotifications(
            @PathVariable Long userId) {

        return notificationService.getUserNotifications(userId);
    }

    @PutMapping("/{id}/read")
    public String markAsRead(@PathVariable Long id) {

        notificationService.markAsRead(id);

        return "Notification marked as read.";
    }

    @GetMapping("/user/{userId}/unread-count")
    public long unreadCount(@PathVariable Long userId) {

        return notificationService.unreadCount(userId);
    }
    @GetMapping
    public List<NotificationResponse> getAllNotifications() {

        return notificationService.getAllNotifications();

    }
}
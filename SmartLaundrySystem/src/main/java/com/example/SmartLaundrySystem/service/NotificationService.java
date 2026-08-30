package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.NotificationResponse;

import java.util.List;

public interface NotificationService {

    List<NotificationResponse> getUserNotifications(Long userId);

    void markAsRead(Long id);

    long unreadCount(Long userId);

    List<NotificationResponse> getAllNotifications();

}
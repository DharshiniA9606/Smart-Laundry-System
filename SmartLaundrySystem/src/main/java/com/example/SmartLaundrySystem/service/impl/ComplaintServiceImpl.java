package com.example.SmartLaundrySystem.service.impl;

import com.example.SmartLaundrySystem.dto.ComplaintRequest;
import com.example.SmartLaundrySystem.dto.ComplaintResponse;
import com.example.SmartLaundrySystem.entity.Complaint;
import com.example.SmartLaundrySystem.entity.Notification;
import com.example.SmartLaundrySystem.entity.User;
import com.example.SmartLaundrySystem.enums.ComplaintStatus;
import com.example.SmartLaundrySystem.repository.ComplaintRepository;
import com.example.SmartLaundrySystem.repository.NotificationRepository;
import com.example.SmartLaundrySystem.repository.UserRepository;
import com.example.SmartLaundrySystem.service.ComplaintService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public ComplaintServiceImpl(ComplaintRepository complaintRepository,
                                UserRepository userRepository,
                                NotificationRepository notificationRepository) {
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    @Override
    public ComplaintResponse createComplaint(ComplaintRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Complaint complaint = new Complaint();
        complaint.setUser(user);
        complaint.setSubject(request.getSubject());
        complaint.setDescription(request.getDescription());
        complaint.setStatus(ComplaintStatus.PENDING);

        Complaint saved = complaintRepository.save(complaint);

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setTitle("Complaint Submitted");
        notification.setMessage("Your complaint has been submitted successfully.");
        notification.setRead(false);
        notificationRepository.save(notification);

        return mapToResponse(saved);
    }

    @Override
    public List<ComplaintResponse> getAllComplaints() {
        return complaintRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ComplaintResponse> getUserComplaints(Long userId) {
        return complaintRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ComplaintResponse resolveComplaint(Long id) {

        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setStatus(ComplaintStatus.RESOLVED);

        Complaint updated = complaintRepository.save(complaint);

        // Create notification
        Notification notification = new Notification();
        notification.setUser(complaint.getUser());
        notification.setTitle("Complaint Resolved");
        notification.setMessage(
                "Your complaint \"" + complaint.getSubject() + "\" has been resolved."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(updated);
    }

    @Override
    public ComplaintResponse rejectComplaint(Long id) {

        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setStatus(ComplaintStatus.REJECTED);

        Complaint updated = complaintRepository.save(complaint);

        // Create notification
        Notification notification = new Notification();
        notification.setUser(complaint.getUser());
        notification.setTitle("Complaint Rejected");
        notification.setMessage(
                "Your complaint \"" + complaint.getSubject() + "\" has been rejected."
        );
        notification.setRead(false);

        notificationRepository.save(notification);

        return mapToResponse(updated);
    }

    private ComplaintResponse mapToResponse(Complaint complaint) {

        ComplaintResponse response = new ComplaintResponse();

        response.setId(complaint.getId());
        response.setUserName(complaint.getUser().getName());
        response.setSubject(complaint.getSubject());
        response.setDescription(complaint.getDescription());
        response.setStatus(complaint.getStatus());

        return response;
    }
}
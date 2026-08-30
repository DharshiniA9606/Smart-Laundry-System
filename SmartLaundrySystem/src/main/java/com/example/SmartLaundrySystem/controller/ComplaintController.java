package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.ComplaintRequest;
import com.example.SmartLaundrySystem.dto.ComplaintResponse;
import com.example.SmartLaundrySystem.service.ComplaintService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ComplaintResponse createComplaint(@RequestBody ComplaintRequest request) {
        return complaintService.createComplaint(request);
    }

    @GetMapping
    public List<ComplaintResponse> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    @GetMapping("/user/{userId}")
    public List<ComplaintResponse> getUserComplaints(@PathVariable Long userId) {
        return complaintService.getUserComplaints(userId);
    }

    @PutMapping("/{id}/resolve")
    public ComplaintResponse resolveComplaint(@PathVariable Long id) {
        return complaintService.resolveComplaint(id);
    }

    @PutMapping("/{id}/reject")
    public ComplaintResponse rejectComplaint(@PathVariable Long id) {
        return complaintService.rejectComplaint(id);
    }
}
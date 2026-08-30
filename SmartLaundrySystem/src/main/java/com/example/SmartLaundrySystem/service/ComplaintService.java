package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.ComplaintRequest;
import com.example.SmartLaundrySystem.dto.ComplaintResponse;

import java.util.List;

public interface ComplaintService {

    ComplaintResponse createComplaint(ComplaintRequest request);

    List<ComplaintResponse> getAllComplaints();

    List<ComplaintResponse> getUserComplaints(Long userId);

    ComplaintResponse resolveComplaint(Long id);

    ComplaintResponse rejectComplaint(Long id);

}

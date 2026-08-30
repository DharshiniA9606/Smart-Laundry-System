package com.example.SmartLaundrySystem.repository;

import com.example.SmartLaundrySystem.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintRepository
        extends JpaRepository<Complaint,Long>{

    List<Complaint> findByUserId(Long userId);

}
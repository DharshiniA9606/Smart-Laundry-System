package com.example.SmartLaundrySystem.repository;

import com.example.SmartLaundrySystem.entity.Machine;
import com.example.SmartLaundrySystem.enums.MachineStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MachineRepository extends JpaRepository<Machine, Long> {

    boolean existsByMachineNumber(String machineNumber);
    long countByStatus(MachineStatus status);

    long countByActiveTrue();

}
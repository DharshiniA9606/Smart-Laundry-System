package com.example.SmartLaundrySystem.repository;

import com.example.SmartLaundrySystem.entity.Booking;
import com.example.SmartLaundrySystem.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByMachineId(Long machineId);

    long countByStatus(BookingStatus status);

    long count();

    @Query("""
SELECT b.machine.machineNumber
FROM Booking b
GROUP BY b.machine.machineNumber
ORDER BY COUNT(b) DESC
LIMIT 1
""")
    String findMostUsedMachine();

    @Query("""
SELECT b.machine.machineNumber
FROM Booking b
GROUP BY b.machine.machineNumber
ORDER BY COUNT(b) ASC
LIMIT 1
""")
    String findLeastUsedMachine();

}

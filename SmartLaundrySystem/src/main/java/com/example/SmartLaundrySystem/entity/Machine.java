package com.example.SmartLaundrySystem.entity;

import com.example.SmartLaundrySystem.enums.MachineStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "machines")
@Getter
@Setter
public class Machine extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String machineNumber;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private double capacity;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MachineStatus status;

    @Column(nullable = false)
    private boolean active = true;
}

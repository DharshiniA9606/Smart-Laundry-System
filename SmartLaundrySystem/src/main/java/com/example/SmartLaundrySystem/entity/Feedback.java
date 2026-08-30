package com.example.SmartLaundrySystem.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name="feedback")
@Getter
@Setter
public class Feedback extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int rating;

    @Column(length=1000)
    private String comments;

    @ManyToOne
    @JoinColumn(name="user_id")
    private User user;
}
package com.example.SmartLaundrySystem.dto;

import com.example.SmartLaundrySystem.enums.Role;
import lombok.Data;

@Data
public class UserResponse {

    private Long id;

    private String name;

    private String email;

    private String phone;

    private Role role;

    private boolean active;

}
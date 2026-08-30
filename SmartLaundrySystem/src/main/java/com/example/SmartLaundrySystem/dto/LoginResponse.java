package com.example.SmartLaundrySystem.dto;

import com.example.SmartLaundrySystem.enums.Role;
import lombok.Data;

@Data
public class LoginResponse {

    private Long id;

    private String name;

    private String email;

    private Role role;

}
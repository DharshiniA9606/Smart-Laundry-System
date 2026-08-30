package com.example.SmartLaundrySystem.controller;

import com.example.SmartLaundrySystem.dto.LoginRequest;
import com.example.SmartLaundrySystem.dto.LoginResponse;
import com.example.SmartLaundrySystem.dto.UserRequest;
import com.example.SmartLaundrySystem.dto.UserResponse;
import com.example.SmartLaundrySystem.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {
    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody UserRequest request) {

        return userService.register(request);

    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        return userService.login(request);

    }
}

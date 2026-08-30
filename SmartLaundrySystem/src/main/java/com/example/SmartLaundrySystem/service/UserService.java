package com.example.SmartLaundrySystem.service;

import com.example.SmartLaundrySystem.dto.LoginRequest;
import com.example.SmartLaundrySystem.dto.LoginResponse;
import com.example.SmartLaundrySystem.dto.UserRequest;
import com.example.SmartLaundrySystem.dto.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse register(UserRequest request);

    LoginResponse login(LoginRequest request);

    List<UserResponse> getAllUsers();

    UserResponse getUser(Long id);

    void deleteUser(Long id);
    UserResponse updateUser(Long id, UserRequest request);

}
package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.LoginRequest;
import com.logimind.logimindbackendmaven.dto.request.RegisterRequest;
import com.logimind.logimindbackendmaven.dto.response.AuthResponse;
import com.logimind.logimindbackendmaven.dto.response.UserResponseDTO;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    UserResponseDTO register(RegisterRequest request);
}

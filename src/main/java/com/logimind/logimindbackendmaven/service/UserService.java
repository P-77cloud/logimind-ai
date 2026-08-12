package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.UserRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.UserResponseDTO;
import com.logimind.logimindbackendmaven.entity.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {
    UserResponseDTO createUser(UserRequestDTO dto);
    UserResponseDTO getUserById(Long id);
    UserResponseDTO getUserByUsername(String username);
    Page<UserResponseDTO> getAllUsers(Pageable pageable);
    Page<UserResponseDTO> getUsersByRole(Role role, Pageable pageable);
    UserResponseDTO updateUser(Long id, UserRequestDTO dto);
    void deleteUser(Long id);
}

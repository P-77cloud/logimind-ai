package com.logimind.logimindbackendmaven.mapper;

import com.logimind.logimindbackendmaven.dto.request.UserRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.UserResponseDTO;
import com.logimind.logimindbackendmaven.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public UserResponseDTO toDto(User user) {
        if (user == null) {
            return null;
        }
        return UserResponseDTO.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phoneNumber(user.getPhoneNumber())
                .role(user.getRole())
                .enabled(user.getEnabled())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }

    public User toEntity(UserRequestDTO dto) {
        if (dto == null) {
            return null;
        }
        return User.builder()
                .username(dto.getUsername())
                .email(dto.getEmail())
                .password(dto.getPassword())
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .phoneNumber(dto.getPhoneNumber())
                .role(dto.getRole())
                .enabled(dto.getEnabled() != null ? dto.getEnabled() : true)
                .build();
    }

    public void updateEntity(User user, UserRequestDTO dto) {
        if (user == null || dto == null) {
            return;
        }
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setPhoneNumber(dto.getPhoneNumber());
        user.setRole(dto.getRole());
        if (dto.getEnabled() != null) {
            user.setEnabled(dto.getEnabled());
        }
    }
}

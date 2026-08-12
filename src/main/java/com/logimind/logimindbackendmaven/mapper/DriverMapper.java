package com.logimind.logimindbackendmaven.mapper;

import com.logimind.logimindbackendmaven.dto.request.DriverRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.DriverResponseDTO;
import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DriverMapper {

    private final UserMapper userMapper;

    public DriverResponseDTO toDto(Driver driver) {
        if (driver == null) {
            return null;
        }
        return DriverResponseDTO.builder()
                .id(driver.getId())
                .user(userMapper.toDto(driver.getUser()))
                .licenseNumber(driver.getLicenseNumber())
                .licenseCategory(driver.getLicenseCategory())
                .experienceYears(driver.getExperienceYears())
                .status(driver.getStatus())
                .rating(driver.getRating())
                .createdAt(driver.getCreatedAt())
                .updatedAt(driver.getUpdatedAt())
                .build();
    }

    public Driver toEntity(DriverRequestDTO dto, User user) {
        if (dto == null) {
            return null;
        }
        return Driver.builder()
                .user(user)
                .licenseNumber(dto.getLicenseNumber())
                .licenseCategory(dto.getLicenseCategory())
                .experienceYears(dto.getExperienceYears())
                .status(dto.getStatus())
                .rating(dto.getRating())
                .build();
    }

    public void updateEntity(Driver driver, DriverRequestDTO dto, User user) {
        if (driver == null || dto == null) {
            return;
        }
        if (user != null) {
            driver.setUser(user);
        }
        driver.setLicenseNumber(dto.getLicenseNumber());
        driver.setLicenseCategory(dto.getLicenseCategory());
        driver.setExperienceYears(dto.getExperienceYears());
        driver.setStatus(dto.getStatus());
        driver.setRating(dto.getRating());
    }
}

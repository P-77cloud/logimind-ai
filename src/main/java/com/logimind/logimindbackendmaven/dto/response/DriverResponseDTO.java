package com.logimind.logimindbackendmaven.dto.response;

import com.logimind.logimindbackendmaven.entity.DriverStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DriverResponseDTO {
    private Long id;
    private UserResponseDTO user;
    private String licenseNumber;
    private String licenseCategory;
    private Integer experienceYears;
    private DriverStatus status;
    private Double rating;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

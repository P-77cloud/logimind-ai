package com.logimind.logimindbackendmaven.dto.response;

import com.logimind.logimindbackendmaven.entity.MaintenanceStatus;
import com.logimind.logimindbackendmaven.entity.MaintenanceType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceRecordResponseDTO {
    private Long id;
    private VehicleResponseDTO vehicle;
    private LocalDateTime serviceDate;
    private MaintenanceType serviceType;
    private String description;
    private Double cost;
    private String performedBy;
    private LocalDateTime nextServiceDueDate;
    private MaintenanceStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

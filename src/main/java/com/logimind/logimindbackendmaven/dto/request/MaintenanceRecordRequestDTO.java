package com.logimind.logimindbackendmaven.dto.request;

import com.logimind.logimindbackendmaven.entity.MaintenanceStatus;
import com.logimind.logimindbackendmaven.entity.MaintenanceType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceRecordRequestDTO {

    @NotNull(message = "Vehicle ID is required")
    private Long vehicleId;

    @NotNull(message = "Service date is required")
    private LocalDateTime serviceDate;

    @NotNull(message = "Service type is required")
    private MaintenanceType serviceType;

    private String description;

    @NotNull(message = "Cost is required")
    @PositiveOrZero(message = "Cost cannot be negative")
    private Double cost;

    private String performedBy;

    private LocalDateTime nextServiceDueDate;

    @NotNull(message = "Maintenance status is required")
    private MaintenanceStatus status;
}

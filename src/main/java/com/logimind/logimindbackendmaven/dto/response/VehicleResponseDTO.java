package com.logimind.logimindbackendmaven.dto.response;

import com.logimind.logimindbackendmaven.entity.FuelType;
import com.logimind.logimindbackendmaven.entity.VehicleStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VehicleResponseDTO {
    private Long id;
    private String licensePlate;
    private String make;
    private String model;
    private Integer year;
    private String vin;
    private FuelType fuelType;
    private Double capacityTons;
    private Double currentMileage;
    private VehicleStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

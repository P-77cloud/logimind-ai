package com.logimind.logimindbackendmaven.dto.request;

import com.logimind.logimindbackendmaven.entity.FuelType;
import com.logimind.logimindbackendmaven.entity.VehicleStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VehicleRequestDTO {

    @NotBlank(message = "License plate is required")
    private String licensePlate;

    @NotBlank(message = "Make is required")
    private String make;

    @NotBlank(message = "Model is required")
    private String model;

    private Integer year;

    private String vin;

    @NotNull(message = "Fuel type is required")
    private FuelType fuelType;

    @Min(value = 0, message = "Capacity tons must be positive")
    private Double capacityTons;

    @Min(value = 0, message = "Current mileage must be positive")
    private Double currentMileage;

    @NotNull(message = "Vehicle status is required")
    private VehicleStatus status;
}

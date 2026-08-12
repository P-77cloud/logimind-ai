package com.logimind.logimindbackendmaven.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FuelRecordRequestDTO {

    @NotNull(message = "Vehicle ID is required")
    private Long vehicleId;

    private Long driverId;

    @NotNull(message = "Refuel date is required")
    private LocalDateTime refuelDate;

    @NotNull(message = "Liters is required")
    @Positive(message = "Liters must be positive")
    private Double liters;

    @NotNull(message = "Cost per liter is required")
    @Positive(message = "Cost per liter must be positive")
    private Double costPerLiter;

    private Double odometerReading;

    private String gasStationLocation;
}

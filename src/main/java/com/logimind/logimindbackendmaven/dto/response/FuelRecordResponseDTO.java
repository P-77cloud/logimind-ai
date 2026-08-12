package com.logimind.logimindbackendmaven.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FuelRecordResponseDTO {
    private Long id;
    private VehicleResponseDTO vehicle;
    private DriverResponseDTO driver;
    private LocalDateTime refuelDate;
    private Double liters;
    private Double costPerLiter;
    private Double totalCost;
    private Double odometerReading;
    private String gasStationLocation;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

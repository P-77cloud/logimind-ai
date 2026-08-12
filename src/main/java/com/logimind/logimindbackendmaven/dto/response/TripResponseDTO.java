package com.logimind.logimindbackendmaven.dto.response;

import com.logimind.logimindbackendmaven.entity.TripStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripResponseDTO {
    private Long id;
    private String tripNumber;
    private DriverResponseDTO driver;
    private VehicleResponseDTO vehicle;
    private String startLocation;
    private String endLocation;
    private LocalDateTime scheduledStartTime;
    private LocalDateTime actualStartTime;
    private LocalDateTime actualEndTime;
    private Double distanceKm;
    private TripStatus status;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

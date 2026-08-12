package com.logimind.logimindbackendmaven.dto.request;

import com.logimind.logimindbackendmaven.entity.TripStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripRequestDTO {

    @NotBlank(message = "Trip number is required")
    private String tripNumber;

    private Long driverId;

    private Long vehicleId;

    @NotBlank(message = "Start location is required")
    private String startLocation;

    @NotBlank(message = "End location is required")
    private String endLocation;

    private LocalDateTime scheduledStartTime;

    private LocalDateTime actualStartTime;

    private LocalDateTime actualEndTime;

    private Double distanceKm;

    @NotNull(message = "Trip status is required")
    private TripStatus status;

    private String notes;
}

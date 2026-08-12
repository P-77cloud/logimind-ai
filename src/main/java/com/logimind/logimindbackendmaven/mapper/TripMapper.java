package com.logimind.logimindbackendmaven.mapper;

import com.logimind.logimindbackendmaven.dto.request.TripRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.TripResponseDTO;
import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.Trip;
import com.logimind.logimindbackendmaven.entity.Vehicle;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class TripMapper {

    private final DriverMapper driverMapper;
    private final VehicleMapper vehicleMapper;

    public TripResponseDTO toDto(Trip trip) {
        if (trip == null) {
            return null;
        }
        return TripResponseDTO.builder()
                .id(trip.getId())
                .tripNumber(trip.getTripNumber())
                .driver(driverMapper.toDto(trip.getDriver()))
                .vehicle(vehicleMapper.toDto(trip.getVehicle()))
                .startLocation(trip.getStartLocation())
                .endLocation(trip.getEndLocation())
                .scheduledStartTime(trip.getScheduledStartTime())
                .actualStartTime(trip.getActualStartTime())
                .actualEndTime(trip.getActualEndTime())
                .distanceKm(trip.getDistanceKm())
                .status(trip.getStatus())
                .notes(trip.getNotes())
                .createdAt(trip.getCreatedAt())
                .updatedAt(trip.getUpdatedAt())
                .build();
    }

    public Trip toEntity(TripRequestDTO dto, Driver driver, Vehicle vehicle) {
        if (dto == null) {
            return null;
        }
        return Trip.builder()
                .tripNumber(dto.getTripNumber())
                .driver(driver)
                .vehicle(vehicle)
                .startLocation(dto.getStartLocation())
                .endLocation(dto.getEndLocation())
                .scheduledStartTime(dto.getScheduledStartTime())
                .actualStartTime(dto.getActualStartTime())
                .actualEndTime(dto.getActualEndTime())
                .distanceKm(dto.getDistanceKm())
                .status(dto.getStatus())
                .notes(dto.getNotes())
                .build();
    }

    public void updateEntity(Trip trip, TripRequestDTO dto, Driver driver, Vehicle vehicle) {
        if (trip == null || dto == null) {
            return;
        }
        trip.setTripNumber(dto.getTripNumber());
        if (driver != null) {
            trip.setDriver(driver);
        }
        if (vehicle != null) {
            trip.setVehicle(vehicle);
        }
        trip.setStartLocation(dto.getStartLocation());
        trip.setEndLocation(dto.getEndLocation());
        trip.setScheduledStartTime(dto.getScheduledStartTime());
        trip.setActualStartTime(dto.getActualStartTime());
        trip.setActualEndTime(dto.getActualEndTime());
        trip.setDistanceKm(dto.getDistanceKm());
        trip.setStatus(dto.getStatus());
        trip.setNotes(dto.getNotes());
    }
}

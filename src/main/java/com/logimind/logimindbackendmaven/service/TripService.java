package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.TripRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.TripResponseDTO;
import com.logimind.logimindbackendmaven.entity.TripStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TripService {
    TripResponseDTO createTrip(TripRequestDTO dto);
    TripResponseDTO getTripById(Long id);
    TripResponseDTO getTripByTripNumber(String tripNumber);
    Page<TripResponseDTO> getAllTrips(Pageable pageable);
    Page<TripResponseDTO> getTripsByDriverId(Long driverId, Pageable pageable);
    Page<TripResponseDTO> getTripsByVehicleId(Long vehicleId, Pageable pageable);
    Page<TripResponseDTO> getTripsByStatus(TripStatus status, Pageable pageable);
    TripResponseDTO updateTrip(Long id, TripRequestDTO dto);
    TripResponseDTO updateTripStatus(Long id, TripStatus status);
    void deleteTrip(Long id);
}

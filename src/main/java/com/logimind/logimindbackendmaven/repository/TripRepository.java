package com.logimind.logimindbackendmaven.repository;

import com.logimind.logimindbackendmaven.entity.Trip;
import com.logimind.logimindbackendmaven.entity.TripStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {
    Optional<Trip> findByTripNumber(String tripNumber);
    Boolean existsByTripNumber(String tripNumber);
    Page<Trip> findByDriverId(Long driverId, Pageable pageable);
    Page<Trip> findByVehicleId(Long vehicleId, Pageable pageable);
    Page<Trip> findByStatus(TripStatus status, Pageable pageable);
}

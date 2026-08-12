package com.logimind.logimindbackendmaven.repository;

import com.logimind.logimindbackendmaven.entity.Vehicle;
import com.logimind.logimindbackendmaven.entity.VehicleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    Optional<Vehicle> findByLicensePlate(String licensePlate);
    Optional<Vehicle> findByVin(String vin);
    Boolean existsByLicensePlate(String licensePlate);
    Boolean existsByVin(String vin);
    Page<Vehicle> findByStatus(VehicleStatus status, Pageable pageable);
}

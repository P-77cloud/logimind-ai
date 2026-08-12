package com.logimind.logimindbackendmaven.repository;

import com.logimind.logimindbackendmaven.entity.FuelRecord;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FuelRecordRepository extends JpaRepository<FuelRecord, Long> {
    Page<FuelRecord> findByVehicleId(Long vehicleId, Pageable pageable);
    Page<FuelRecord> findByDriverId(Long driverId, Pageable pageable);
}

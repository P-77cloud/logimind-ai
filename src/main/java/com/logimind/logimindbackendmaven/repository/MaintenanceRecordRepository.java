package com.logimind.logimindbackendmaven.repository;

import com.logimind.logimindbackendmaven.entity.MaintenanceRecord;
import com.logimind.logimindbackendmaven.entity.MaintenanceStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MaintenanceRecordRepository extends JpaRepository<MaintenanceRecord, Long> {
    Page<MaintenanceRecord> findByVehicleId(Long vehicleId, Pageable pageable);
    Page<MaintenanceRecord> findByStatus(MaintenanceStatus status, Pageable pageable);
}

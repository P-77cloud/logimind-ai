package com.logimind.logimindbackendmaven.repository;

import com.logimind.logimindbackendmaven.entity.Driver;
import com.logimind.logimindbackendmaven.entity.DriverStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {
    Optional<Driver> findByUserId(Long userId);
    Optional<Driver> findByLicenseNumber(String licenseNumber);
    Boolean existsByLicenseNumber(String licenseNumber);
    Boolean existsByUserId(Long userId);
    Page<Driver> findByStatus(DriverStatus status, Pageable pageable);
}

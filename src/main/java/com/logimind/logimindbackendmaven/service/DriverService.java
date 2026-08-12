package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.DriverRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.DriverResponseDTO;
import com.logimind.logimindbackendmaven.entity.DriverStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface DriverService {
    DriverResponseDTO createDriver(DriverRequestDTO dto);
    DriverResponseDTO getDriverById(Long id);
    DriverResponseDTO getDriverByUserId(Long userId);
    Page<DriverResponseDTO> getAllDrivers(Pageable pageable);
    Page<DriverResponseDTO> getDriversByStatus(DriverStatus status, Pageable pageable);
    DriverResponseDTO updateDriver(Long id, DriverRequestDTO dto);
    void deleteDriver(Long id);
}

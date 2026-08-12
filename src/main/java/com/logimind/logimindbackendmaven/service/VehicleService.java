package com.logimind.logimindbackendmaven.service;

import com.logimind.logimindbackendmaven.dto.request.VehicleRequestDTO;
import com.logimind.logimindbackendmaven.dto.response.VehicleResponseDTO;
import com.logimind.logimindbackendmaven.entity.VehicleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface VehicleService {
    VehicleResponseDTO createVehicle(VehicleRequestDTO dto);
    VehicleResponseDTO getVehicleById(Long id);
    VehicleResponseDTO getVehicleByLicensePlate(String licensePlate);
    Page<VehicleResponseDTO> getAllVehicles(Pageable pageable);
    Page<VehicleResponseDTO> getVehiclesByStatus(VehicleStatus status, Pageable pageable);
    VehicleResponseDTO updateVehicle(Long id, VehicleRequestDTO dto);
    void deleteVehicle(Long id);
}
